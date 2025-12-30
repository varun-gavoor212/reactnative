import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { router } from 'expo-router';
import { authService } from '@/services/auth.service';
import type { AuthState, User, LoginCredentials, RegisterData } from '@/types/auth';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  refreshAuth: () => Promise<void>;
  verifyOTP: (otp: string) => Promise<boolean>;
  isOTPVerified: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isLoading: true,
    isAuthenticated: false,
  });
  const [isOTPVerified, setIsOTPVerified] = useState(false);

  // Check if user is already authenticated on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const [token, user] = await Promise.all([
        authService.getToken(),
        authService.getUser(),
      ]);

      if (token && user) {
        // Check if OTP was previously verified (stored in secure store)
        const otpVerified = await authService.getOTPVerificationStatus();
        setAuthState({
          user,
          token,
          isLoading: false,
          isAuthenticated: true,
        });
        setIsOTPVerified(otpVerified);
      } else {
        setAuthState({
          user: null,
          token: null,
          isLoading: false,
          isAuthenticated: false,
        });
        setIsOTPVerified(false);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
      setAuthState({
        user: null,
        token: null,
        isLoading: false,
        isAuthenticated: false,
      });
    }
  };

  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      setAuthState((prev) => ({ ...prev, isLoading: true }));
      const authData = await authService.login(credentials);
      
      setAuthState({
        user: authData.user,
        token: authData.token,
        isLoading: false,
        isAuthenticated: true,
      });
      setIsOTPVerified(false); // Reset OTP verification on new login

      // Navigate to OTP verification screen instead of main app
      router.replace({ pathname: '/otp-verify', params: { email: credentials.email } });
    } catch (error) {
      setAuthState((prev) => ({ ...prev, isLoading: false }));
      throw error;
    }
  }, []);

  const register = useCallback(async (data: RegisterData) => {
    try {
      setAuthState((prev) => ({ ...prev, isLoading: true }));
      const authData = await authService.register(data);
      
      setAuthState({
        user: authData.user,
        token: authData.token,
        isLoading: false,
        isAuthenticated: true,
      });
      setIsOTPVerified(false); // Reset OTP verification on new registration

      // Navigate to OTP verification screen instead of main app
      router.replace({ pathname: '/otp-verify', params: { email: data.email } });
    } catch (error) {
      setAuthState((prev) => ({ ...prev, isLoading: false }));
      throw error;
    }
  }, []);

  const loginWithGoogle = useCallback(async () => {
    try {
      setAuthState((prev) => ({ ...prev, isLoading: true }));
      
      // Verify method exists
      if (typeof authService.signInWithGoogle !== 'function') {
        throw new Error('Google Sign-In is not available. Please check your configuration.');
      }
      
      const googleAuth = await authService.signInWithGoogle();
      
      setAuthState({
        user: googleAuth.user,
        token: googleAuth.token,
        isLoading: false,
        isAuthenticated: true,
      });
      setIsOTPVerified(false); // Reset OTP verification on Google login

      // Navigate to OTP verification screen
      router.replace({ pathname: '/otp-verify', params: { email: googleAuth.user.email } });
    } catch (error) {
      setAuthState((prev) => ({ ...prev, isLoading: false }));
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      setAuthState((prev) => ({ ...prev, isLoading: true }));
      await authService.logout();
      
      setAuthState({
        user: null,
        token: null,
        isLoading: false,
        isAuthenticated: false,
      });
      setIsOTPVerified(false); // Reset OTP verification on logout

      // Navigate to login
      router.replace('/login');
    } catch (error) {
      console.error('Error logging out:', error);
      // Still clear local state even if API call fails
      setAuthState({
        user: null,
        token: null,
        isLoading: false,
        isAuthenticated: false,
      });
      router.replace('/login');
    }
  }, []);

  const refreshAuth = useCallback(async () => {
    await checkAuthStatus();
  }, []);

  const verifyOTP = useCallback(async (otp: string): Promise<boolean> => {
    // Static OTP validation
    const STATIC_OTP = '123456';
    
    if (otp === STATIC_OTP) {
      // Store OTP verification status
      await authService.setOTPVerificationStatus(true);
      setIsOTPVerified(true);
      return true;
    }
    return false;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        register,
        loginWithGoogle,
        logout,
        refreshAuth,
        verifyOTP,
        isOTPVerified,
      }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

