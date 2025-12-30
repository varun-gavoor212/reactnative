import { envConfig } from '@/config/env';
import type { AuthResponse, GoogleAuthResponse, LoginCredentials, RegisterData } from '@/types/auth';
import * as SecureStore from 'expo-secure-store';

// Import Google auth service - use try/catch to handle loading errors gracefully
let googleAuthService: any = null;

try {
  // Direct import - if this fails, googleAuthService will be null
  const googleAuthModule = require('./google-auth.service');
  googleAuthService = googleAuthModule?.googleAuthService || null;
  
  if (googleAuthService) {
    console.log('✅ Google Auth Service loaded');
  } else {
    console.warn('⚠️ googleAuthService export not found');
  }
} catch (error: any) {
  // Module failed to load - this is OK, we'll handle it gracefully
  console.warn('⚠️ Google Auth Service module not available:', error?.message || 'Unknown error');
  console.warn('💡 Google Sign-In will be disabled. To enable:');
  console.warn('   1. Ensure packages are installed: npm install expo-auth-session expo-crypto');
  console.warn('   2. Restart dev server: npx expo start --clear');
  console.warn('   3. Rebuild native: npx expo prebuild --clean --platform android');
  googleAuthService = null;
}

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';
const OTP_VERIFIED_KEY = 'otp_verified';
const MOCK_USERS_KEY = 'mock_registered_users'; // Key to store registered users persistently

// Import Firebase Auth service - use try/catch to handle loading errors gracefully
let firebaseAuthService: any = null;
let firebaseAuthAvailable = false;

try {
  // Try to load Firebase Auth service
  const firebaseAuthModule = require('./firebase-auth.service');
  firebaseAuthService = firebaseAuthModule?.firebaseAuthService || null;
  
  if (firebaseAuthService) {
    // Test if Firebase modules are actually available
    try {
      // This will fail if Firebase native modules aren't linked
      require('@react-native-firebase/auth');
      firebaseAuthAvailable = true;
      console.log('✅ Firebase Auth Service loaded and available');
    } catch (nativeError: any) {
      console.warn('⚠️ Firebase Auth Service loaded but native modules not available:', nativeError?.message);
      console.warn('💡 Rebuild the app: npx expo prebuild --clean && npx expo run:android');
      firebaseAuthAvailable = false;
    }
  }
} catch (error: any) {
  console.warn('⚠️ Firebase Auth Service not available:', error?.message || 'Unknown error');
  console.warn('💡 Will fall back to API/Mock auth');
  firebaseAuthService = null;
  firebaseAuthAvailable = false;
}

// Use Firebase Auth if available - user wants Firebase only, no mock fallback
const USE_FIREBASE_AUTH = firebaseAuthService !== null && firebaseAuthAvailable;
// Mock mode disabled - use Firebase only
const USE_MOCK_AUTH = false;

class AuthService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = envConfig.apiUrl;
  }

  /**
   * Get registered users from persistent storage
   */
  private async getRegisteredUsers(): Promise<Record<string, { password: string; name: string; id: string }>> {
    try {
      const usersStr = await SecureStore.getItemAsync(MOCK_USERS_KEY);
      if (usersStr) {
        return JSON.parse(usersStr);
      }
    } catch (error) {
      console.error('Error getting registered users:', error);
    }
    
    // Return default mock users
    return {
      'test@example.com': { password: 'password123', name: 'Test User', id: 'mock-test-1' },
      'demo@example.com': { password: 'demo123', name: 'Demo User', id: 'mock-demo-1' },
      'admin@example.com': { password: 'admin123', name: 'Admin User', id: 'mock-admin-1' },
    };
  }

  /**
   * Save registered users to persistent storage
   */
  private async saveRegisteredUsers(users: Record<string, { password: string; name: string; id: string }>): Promise<void> {
    try {
      await SecureStore.setItemAsync(MOCK_USERS_KEY, JSON.stringify(users));
    } catch (error) {
      console.error('Error saving registered users:', error);
    }
  }

  /**
   * Mock authentication for development/testing
   */
  private async mockAuth(credentials: LoginCredentials): Promise<AuthResponse> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Get registered users (includes both default and newly registered users)
    const mockUsers = await this.getRegisteredUsers();
    const email = credentials.email.toLowerCase();
    const user = mockUsers[email];

    if (!user || user.password !== credentials.password) {
      throw new Error('Invalid email or password');
    }

    const authData: AuthResponse = {
      user: {
        id: user.id,
        email: email,
        name: user.name,
      },
      token: `mock-token-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };

    await this.saveAuthData(authData);
    return authData;
  }

  /**
   * Mock registration for development/testing
   */
  private async mockRegister(data: RegisterData): Promise<AuthResponse> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Get existing registered users
    const mockUsers = await this.getRegisteredUsers();
    const email = data.email.toLowerCase();

    // Check if email already exists
    if (mockUsers[email]) {
      throw new Error('Email already registered');
    }

    // Add new user to registered users
    const newUser = {
      password: data.password,
      name: data.name || 'New User',
      id: `mock-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    mockUsers[email] = newUser;
    await this.saveRegisteredUsers(mockUsers);

    const authData: AuthResponse = {
      user: {
        id: newUser.id,
        email: email,
        name: newUser.name,
      },
      token: `mock-token-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };

    await this.saveAuthData(authData);
    return authData;
  }

  /**
   * Register a new user
   */
  async register(data: RegisterData): Promise<AuthResponse> {
    // Firebase Auth is required - no fallback to mock or API
    if (!USE_FIREBASE_AUTH || !firebaseAuthService) {
      throw new Error('Firebase Auth is not available. Please rebuild the app: npx expo prebuild --clean && npx expo run:android');
    }

    try {
      const authData = await firebaseAuthService.register(data);
      await this.saveAuthData(authData);
      return authData;
    } catch (error: any) {
      // Let Firebase errors propagate - user wants Firebase only
      console.error('❌ Firebase Auth error:', error?.message || error);
      throw error;
    }
  }

  /**
   * Login with email and password
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Firebase Auth is required - no fallback to mock or API
    if (!USE_FIREBASE_AUTH || !firebaseAuthService) {
      throw new Error('Firebase Auth is not available. Please rebuild the app: npx expo prebuild --clean && npx expo run:android');
    }

    try {
      const authData = await firebaseAuthService.login(credentials);
      await this.saveAuthData(authData);
      return authData;
    } catch (error: any) {
      // Let Firebase errors propagate - user wants Firebase only
      console.error('❌ Firebase Auth error:', error?.message || error);
      throw error;
    }
  }

  /**
   * Logout the current user
   */
  async logout(): Promise<void> {
    try {
      // Logout from Firebase if using Firebase Auth
      if (USE_FIREBASE_AUTH && firebaseAuthService) {
        try {
          await firebaseAuthService.logout();
        } catch (error) {
          console.warn('Firebase logout error:', error);
          // Continue with clearing local data
        }
      }

      // Optionally call API logout endpoint
      const token = await this.getToken();
      if (token) {
        await fetch(`${this.baseUrl}/auth/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'X-API-Key': envConfig.apiKey,
          },
        }).catch(() => {
          // Ignore errors on logout endpoint
        });
      }
    } finally {
      await this.clearAuthData();
    }
  }

  /**
   * Get stored authentication token
   */
  async getToken(): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(TOKEN_KEY);
    } catch (error) {
      console.error('Error getting token:', error);
      return null;
    }
  }

  /**
   * Get stored user data
   */
  async getUser(): Promise<any | null> {
    try {
      const userStr = await SecureStore.getItemAsync(USER_KEY);
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  }

  /**
   * Check if user is authenticated
   */
  async isAuthenticated(): Promise<boolean> {
    const token = await this.getToken();
    return !!token;
  }

  /**
   * Save authentication data securely
   */
  private async saveAuthData(authData: AuthResponse): Promise<void> {
    try {
      await SecureStore.setItemAsync(TOKEN_KEY, authData.token);
      await SecureStore.setItemAsync(USER_KEY, JSON.stringify(authData.user));
    } catch (error) {
      console.error('Error saving auth data:', error);
      throw new Error('Failed to save authentication data');
    }
  }

  /**
   * Clear authentication data
   */
  private async clearAuthData(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
      await SecureStore.deleteItemAsync(USER_KEY);
      await SecureStore.deleteItemAsync(OTP_VERIFIED_KEY);
    } catch (error) {
      console.error('Error clearing auth data:', error);
    }
  }

  /**
   * Get OTP verification status
   */
  async getOTPVerificationStatus(): Promise<boolean> {
    try {
      const verified = await SecureStore.getItemAsync(OTP_VERIFIED_KEY);
      return verified === 'true';
    } catch (error) {
      console.error('Error getting OTP verification status:', error);
      return false;
    }
  }

  /**
   * Set OTP verification status
   */
  async setOTPVerificationStatus(verified: boolean): Promise<void> {
    try {
      await SecureStore.setItemAsync(OTP_VERIFIED_KEY, verified.toString());
    } catch (error) {
      console.error('Error setting OTP verification status:', error);
    }
  }

  /**
   * Sign in with Google
   */
  async signInWithGoogle(): Promise<GoogleAuthResponse> {
    try {
      // Try to reload the service if it's not available
      if (!googleAuthService) {
        try {
          const googleAuthModule = require('./google-auth.service');
          googleAuthService = googleAuthModule?.googleAuthService || null;
        } catch (reloadError: any) {
          console.error('Failed to reload google-auth.service:', reloadError?.message);
        }
      }
      
      // Check if Google auth service is available
      if (!googleAuthService || googleAuthService === null || googleAuthService === undefined) {
        throw new Error(
          'Google Auth Service is not available.\n\n' +
          'Please ensure:\n' +
          '1. Packages are installed: npm install expo-auth-session expo-crypto\n' +
          '2. Restart dev server: npx expo start --clear\n' +
          '3. Rebuild native code: npx expo prebuild --clean --platform android\n' +
          '4. Then run: npm run android:dev'
        );
      }
      
      if (typeof googleAuthService.signIn !== 'function') {
        console.error('googleAuthService type:', typeof googleAuthService);
        console.error('googleAuthService:', googleAuthService);
        if (googleAuthService && typeof googleAuthService === 'object') {
          console.error('Available properties:', Object.keys(googleAuthService));
        }
        throw new Error(
          'Google Auth Service signIn method is not available. ' +
          'Please check that google-auth.service.ts exports googleAuthService correctly.'
        );
      }
      
      // Sign in with Google and get tokens
      const googleAuthResult = await googleAuthService.signIn();
      
      // Optionally verify with backend (recommended for production)
      // Uncomment this if you want to verify tokens on your backend
      /*
      const verifiedAuth = await googleAuthService.signInWithBackend(
        googleAuth.accessToken,
        googleAuth.idToken
      );
      */

      // For now, we'll use the direct Google response
      // In production, you should verify the token on your backend
      const authData: AuthResponse = {
        user: googleAuthResult.user,
        token: googleAuthResult.token,
        refreshToken: googleAuthResult.refreshToken,
      };

      await this.saveAuthData(authData);
      return googleAuthResult;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to sign in with Google');
    }
  }

  /**
   * Refresh authentication token
   */
  async refreshToken(): Promise<string | null> {
    try {
      const refreshToken = await SecureStore.getItemAsync('refresh_token');
      if (!refreshToken) {
        return null;
      }

      const response = await fetch(`${this.baseUrl}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': envConfig.apiKey,
        },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        await this.clearAuthData();
        return null;
      }

      const data: { token: string } = await response.json();
      await SecureStore.setItemAsync(TOKEN_KEY, data.token);
      return data.token;
    } catch (error) {
      console.error('Error refreshing token:', error);
      await this.clearAuthData();
      return null;
    }
  }
}

export const authService = new AuthService();

// Verify the method exists (for debugging)
if (typeof authService.signInWithGoogle !== 'function') {
  console.error('signInWithGoogle method is not available on authService');
}

