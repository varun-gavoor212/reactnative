import type { LoginCredentials, RegisterData, AuthResponse, User } from '@/types/auth';

// Lazy load Firebase modules to avoid import errors
let firebaseAuth: any = null;
let firebaseFirestore: any = null;
let firestoreFieldValue: any = null;
let firebaseApp: any = null;

const loadFirebaseModules = () => {
  if (firebaseAuth && firebaseApp) return;
  
  try {
    // Use dynamic require to avoid Metro bundler issues
    let authModule: any;
    let firestoreModule: any;
    let appModule: any;
    
    try {
      appModule = require('@react-native-firebase/app');
    } catch (appError: any) {
      console.error('Failed to require @react-native-firebase/app:', appError?.message);
      throw new Error('Firebase App module not found. Make sure @react-native-firebase/app is installed and the app is rebuilt.');
    }
    
    try {
      authModule = require('@react-native-firebase/auth');
    } catch (authError: any) {
      console.error('Failed to require @react-native-firebase/auth:', authError?.message);
      throw new Error('Firebase Auth module not found. Make sure @react-native-firebase/auth is installed and the app is rebuilt.');
    }
    
    try {
      firestoreModule = require('@react-native-firebase/firestore');
    } catch (firestoreError: any) {
      console.warn('Failed to require @react-native-firebase/firestore:', firestoreError?.message);
      // Firestore is optional, continue without it
    }
    
    // Get Firebase app - React Native Firebase auto-initializes from google-services.json
    const getApps = appModule.getApps || appModule.default?.getApps;
    const getApp = appModule.getApp || appModule.default?.getApp;
    const initializeApp = appModule.initializeApp || appModule.default?.initializeApp;
    
    if (typeof getApps === 'function') {
      let apps = getApps();
      if (apps.length > 0) {
        firebaseApp = apps[0];
        console.log('✅ Firebase App found:', firebaseApp.name);
      } else {
        // Try to initialize Firebase manually if auto-initialization didn't work
        // This can happen if the app hasn't been rebuilt yet
        if (typeof initializeApp === 'function') {
          try {
            // React Native Firebase should auto-initialize from google-services.json
            // But if it doesn't, try to get the default app (which should exist after rebuild)
            firebaseApp = getApp();
            console.log('✅ Firebase App initialized:', firebaseApp.name);
          } catch (initError: any) {
            // If getApp() fails, the app needs to be rebuilt
            const errorMsg = [
              'Firebase App not initialized.',
              '',
              '📋 To fix this:',
              '   1. Make sure android/app/google-services.json exists',
              '   2. Run: npx expo prebuild --clean',
              '   3. Run: npx expo run:android',
              '',
              '💡 React Native Firebase requires native modules that are only available after rebuilding.',
            ].join('\n');
            throw new Error(errorMsg);
          }
        } else {
          const errorMsg = [
            'Firebase App not initialized.',
            '',
            '📋 To fix this:',
            '   1. Make sure android/app/google-services.json exists',
            '   2. Run: npx expo prebuild --clean',
            '   3. Run: npx expo run:android',
            '',
            '💡 React Native Firebase requires native modules that are only available after rebuilding.',
          ].join('\n');
          throw new Error(errorMsg);
        }
      }
    } else if (typeof getApp === 'function') {
      try {
        firebaseApp = getApp();
        console.log('✅ Firebase App found:', firebaseApp.name);
      } catch (error: any) {
        const errorMsg = [
          'Firebase App not initialized.',
          '',
          '📋 To fix this:',
          '   1. Make sure android/app/google-services.json exists',
          '   2. Run: npx expo prebuild --clean',
          '   3. Run: npx expo run:android',
          '',
          '💡 React Native Firebase requires native modules that are only available after rebuilding.',
        ].join('\n');
        throw new Error(errorMsg);
      }
    } else {
      throw new Error('Firebase App module methods not available. Please rebuild the app.');
    }
    
    // React Native Firebase exports default as a function
    firebaseAuth = authModule.default || authModule;
    firebaseFirestore = firestoreModule ? (firestoreModule.default || firestoreModule) : null;
    firestoreFieldValue = firestoreModule?.FieldValue || firestoreModule?.firestore?.FieldValue;
    
    // Verify the auth module is a function
    if (!firebaseAuth) {
      throw new Error('Firebase Auth module is null or undefined');
    }
    
    if (typeof firebaseAuth !== 'function') {
      console.error('Firebase Auth module structure:', {
        moduleType: typeof authModule,
        defaultType: typeof authModule?.default,
        firebaseAuthType: typeof firebaseAuth,
        moduleKeys: Object.keys(authModule || {}),
      });
      throw new Error(`Firebase Auth is not a function, got: ${typeof firebaseAuth}`);
    }
    
    console.log('✅ Firebase Auth modules loaded successfully');
  } catch (error: any) {
    console.error('❌ Failed to load Firebase modules:', error?.message || error);
    throw error; // Re-throw to be caught by caller
  }
};

/**
 * Firebase Authentication Service
 * Handles user authentication using Firebase Auth
 */
class FirebaseAuthService {
  /**
   * Initialize Firebase Auth
   * Firebase automatically initializes from google-services.json
   */
  private initialize() {
    try {
      // Load Firebase modules if not already loaded
      loadFirebaseModules();
      
      // Verify Firebase app is initialized
      if (!firebaseApp) {
        throw new Error('No Firebase App initialized - app needs to be rebuilt');
      }
      
      // Firebase Auth is automatically initialized from google-services.json
      if (!firebaseAuth) {
        throw new Error('Firebase Auth module is null - native module may not be linked');
      }
      
      if (typeof firebaseAuth !== 'function') {
        throw new Error(`Firebase Auth is not a function, got: ${typeof firebaseAuth}`);
      }
      
      // Call the auth function to get the auth instance
      // React Native Firebase automatically uses the default app initialized from google-services.json
      const authInstance = firebaseAuth();
      
      if (!authInstance) {
        throw new Error('Firebase Auth instance is null - app may need to be rebuilt');
      }
      
      return authInstance;
    } catch (error: any) {
      // Check for specific Firebase initialization errors
      const errorMessage = error?.message || '';
      
      // If error already contains helpful instructions, re-throw it
      if (errorMessage.includes('📋 To fix this')) {
        throw error;
      }
      
      if (errorMessage.includes('No Firebase App') || 
          errorMessage.includes('has been created') ||
          errorMessage.includes('call firebase.initializeApp') ||
          errorMessage.includes('Firebase App not initialized')) {
        const errorMsg = [
          'Firebase App not initialized.',
          '',
          '📋 To fix this, you need to rebuild the app:',
          '   1. Make sure android/app/google-services.json exists',
          '   2. Run: npx expo prebuild --clean',
          '   3. Run: npx expo run:android',
          '',
          '💡 React Native Firebase requires native modules that are only available after rebuilding.',
        ].join('\n');
        throw new Error(errorMsg);
      }
      
      if (errorMessage.includes('native module') || 
          errorMessage.includes('not available') ||
          errorMessage.includes('not found')) {
        const errorMsg = [
          'Firebase native modules not available.',
          '',
          '📋 To fix this, you need to rebuild the app:',
          '   1. Make sure android/app/google-services.json exists',
          '   2. Run: npx expo prebuild --clean',
          '   3. Run: npx expo run:android',
          '',
          '💡 React Native Firebase requires native modules that are only available after rebuilding.',
        ].join('\n');
        throw new Error(errorMsg);
      }
      
      // Generic error with instructions
      const errorMsg = [
        `Failed to initialize Firebase Auth: ${errorMessage || 'Unknown error'}`,
        '',
        '📋 To fix this, try:',
        '   1. Make sure android/app/google-services.json exists',
        '   2. Run: npx expo prebuild --clean',
        '   3. Run: npx expo run:android',
        '',
        '💡 React Native Firebase requires native modules that are only available after rebuilding.',
      ].join('\n');
      throw new Error(errorMsg);
    }
  }

  /**
   * Register a new user with email and password
   */
  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      const firebaseAuth = this.initialize();
      
      // Create user with email and password
      const userCredential = await firebaseAuth.createUserWithEmailAndPassword(
        data.email.toLowerCase().trim(),
        data.password
      );

      const firebaseUser = userCredential.user;

      // Get Firebase ID token
      const token = await firebaseUser.getIdToken();

      // Create user profile in Firestore (optional)
      if (data.name && firebaseFirestore) {
        try {
          await firebaseFirestore()
            .collection('users')
            .doc(firebaseUser.uid)
            .set({
              email: firebaseUser.email,
              name: data.name,
              createdAt: firestoreFieldValue?.serverTimestamp() || new Date(),
            });
        } catch (firestoreError) {
          console.warn('Failed to create user profile in Firestore:', firestoreError);
          // Don't fail registration if Firestore fails
        }
      }

      // Map Firebase user to our User type
      const user: User = {
        id: firebaseUser.uid,
        email: firebaseUser.email || data.email,
        name: data.name || firebaseUser.displayName || 'User',
      };

      return {
        user,
        token,
      };
    } catch (error: any) {
      console.error('Firebase registration error:', error);
      
      // Map Firebase errors to user-friendly messages
      if (error.code === 'auth/email-already-in-use') {
        throw new Error('This email is already registered');
      } else if (error.code === 'auth/invalid-email') {
        throw new Error('Invalid email address');
      } else if (error.code === 'auth/weak-password') {
        throw new Error('Password should be at least 6 characters');
      } else if (error.code === 'auth/network-request-failed') {
        throw new Error('Network error. Please check your connection.');
      }
      
      throw new Error(error.message || 'Registration failed. Please try again.');
    }
  }

  /**
   * Login with email and password
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const firebaseAuth = this.initialize();
      
      // Sign in with email and password
      const userCredential = await firebaseAuth.signInWithEmailAndPassword(
        credentials.email.toLowerCase().trim(),
        credentials.password
      );

      const firebaseUser = userCredential.user;

      // Get Firebase ID token
      const token = await firebaseUser.getIdToken();

      // Get user profile from Firestore (if exists)
      let userData: Partial<User> = {};
      if (firebaseFirestore) {
        try {
          const userDoc = await firebaseFirestore()
            .collection('users')
            .doc(firebaseUser.uid)
            .get();
          
          if (userDoc.exists) {
            userData = userDoc.data() as Partial<User>;
          }
        } catch (firestoreError) {
          console.warn('Failed to fetch user profile from Firestore:', firestoreError);
          // Continue without Firestore data
        }
      }

      // Map Firebase user to our User type
      const user: User = {
        id: firebaseUser.uid,
        email: firebaseUser.email || credentials.email,
        name: userData.name || firebaseUser.displayName || 'User',
      };

      return {
        user,
        token,
      };
    } catch (error: any) {
      console.error('Firebase login error:', error);
      
      // Map Firebase errors to user-friendly messages
      if (error.code === 'auth/user-not-found') {
        throw new Error('No account found with this email');
      } else if (error.code === 'auth/wrong-password') {
        throw new Error('Incorrect password');
      } else if (error.code === 'auth/invalid-email') {
        throw new Error('Invalid email address');
      } else if (error.code === 'auth/user-disabled') {
        throw new Error('This account has been disabled');
      } else if (error.code === 'auth/network-request-failed') {
        throw new Error('Network error. Please check your connection.');
      } else if (error.code === 'auth/invalid-credential') {
        throw new Error('Invalid email or password');
      }
      
      throw new Error(error.message || 'Login failed. Please try again.');
    }
  }

  /**
   * Logout the current user
   */
  async logout(): Promise<void> {
    try {
      const firebaseAuth = this.initialize();
      await firebaseAuth.signOut();
      console.log('✅ Firebase logout successful');
    } catch (error: any) {
      console.error('Firebase logout error:', error);
      throw new Error('Failed to logout');
    }
  }

  /**
   * Get current user
   */
  getCurrentUser() {
    try {
      const firebaseAuth = this.initialize();
      return firebaseAuth.currentUser;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    try {
      const firebaseAuth = this.initialize();
      return firebaseAuth.currentUser !== null;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get Firebase ID token
   */
  async getToken(): Promise<string | null> {
    try {
      const firebaseAuth = this.initialize();
      const user = firebaseAuth.currentUser;
      if (user) {
        return await user.getIdToken();
      }
      return null;
    } catch (error) {
      console.error('Error getting token:', error);
      return null;
    }
  }

  /**
   * Send password reset email
   */
  async sendPasswordResetEmail(email: string): Promise<void> {
    try {
      const firebaseAuth = this.initialize();
      await firebaseAuth.sendPasswordResetEmail(email.toLowerCase().trim());
    } catch (error: any) {
      console.error('Password reset error:', error);
      if (error.code === 'auth/user-not-found') {
        throw new Error('No account found with this email');
      } else if (error.code === 'auth/invalid-email') {
        throw new Error('Invalid email address');
      }
      throw new Error(error.message || 'Failed to send password reset email');
    }
  }
}

export const firebaseAuthService = new FirebaseAuthService();

