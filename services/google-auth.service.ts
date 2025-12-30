import type { GoogleAuthResponse, GoogleUserInfo } from '@/types/auth';
import * as AuthSession from 'expo-auth-session';
import Constants from 'expo-constants';

// Google OAuth Configuration
// These should be set in your environment config or Google Cloud Console
const getGoogleClientId = () => {
  const extra = Constants.expoConfig?.extra as any;
  return extra?.GOOGLE_CLIENT_ID || process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID || '';
};

const getGoogleIOSClientId = () => {
  const extra = Constants.expoConfig?.extra as any;
  return extra?.GOOGLE_IOS_CLIENT_ID || process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || getGoogleClientId();
};

const getGoogleAndroidClientId = () => {
  const extra = Constants.expoConfig?.extra as any;
  return extra?.GOOGLE_ANDROID_CLIENT_ID || process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID || getGoogleClientId();
};

class GoogleAuthService {
  private discovery = AuthSession.makeRedirectUri({
    scheme: 'appname',
    path: 'auth/google',
  });

  /**
   * Get Google OAuth configuration based on platform
   * Note: For custom redirect URIs (appname://auth/google), we need to use Web Client ID
   * Android/iOS Client IDs are for package/bundle verification, not redirect URIs
   */
  private getGoogleConfig() {
    // Use Web Client ID for OAuth flow with custom redirect URIs
    // Android/iOS Client IDs are used for package verification, not redirect URIs
    const clientId = getGoogleClientId();

    if (!clientId) {
      throw new Error('Google Client ID is not configured. Please set EXPO_PUBLIC_GOOGLE_CLIENT_ID (Web Client ID) in your environment.');
    }

    return {
      clientId,
      redirectUri: this.discovery,
      responseType: AuthSession.ResponseType.Token, // Token flow (implicit flow) - no PKCE needed
      scopes: ['openid', 'profile', 'email'],
      additionalParameters: {},
      extraParams: {},
    };
  }

  /**
   * Initialize Google Sign-In and get authorization URL
   */
  async getAuthRequest(): Promise<AuthSession.AuthRequest> {
    const config = this.getGoogleConfig();
    
    // Create request without PKCE for Token flow (implicit flow)
    // PKCE is only for Authorization Code flow (ResponseType.Code)
    const request = new AuthSession.AuthRequest({
      clientId: config.clientId,
      scopes: config.scopes,
      responseType: AuthSession.ResponseType.Token,
      redirectUri: AuthSession.makeRedirectUri({
        scheme: 'appname',
        path: 'auth/google',
      }),
      // Explicitly disable PKCE - not compatible with Token response type
      usePKCE: false,
    });

    return request;
  }

  /**
   * Perform Google Sign-In
   * Returns user ID, access token, and user profile
   */
  async signIn(): Promise<GoogleAuthResponse> {
    try {
      const request = await this.getAuthRequest();
      const result = await request.promptAsync({
        authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
      });

      if (result.type === 'success') {
        const { access_token, id_token } = result.params;
        
        if (!access_token) {
          throw new Error('No access token received from Google');
        }

        // Fetch user profile information
        const userInfo = await this.getUserInfo(access_token);
        
        // Get ID token if available
        const googleIdToken = id_token || access_token;

        // Create response with user info and tokens
        const authResponse: GoogleAuthResponse = {
          user: {
            id: userInfo.id,
            email: userInfo.email,
            name: userInfo.name || `${userInfo.given_name || ''} ${userInfo.family_name || ''}`.trim(),
          },
          token: googleIdToken, // Use ID token or access token as app token
          accessToken: access_token, // Google access token
          idToken: id_token, // Google ID token
        };

        return authResponse;
      } else if (result.type === 'error') {
        throw new Error(result.error?.message || 'Google Sign-In was cancelled or failed');
      } else {
        throw new Error('Google Sign-In was cancelled');
      }
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to sign in with Google');
    }
  }

  /**
   * Get user profile information from Google
   */
  private async getUserInfo(accessToken: string): Promise<GoogleUserInfo> {
    try {
      const response = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch user information from Google');
      }

      const userInfo: GoogleUserInfo = await response.json();
      return userInfo;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to get user information');
    }
  }

  /**
   * Sign in with Google and send to backend for verification
   * This is the recommended approach - verify the token on your backend
   */
  async signInWithBackend(accessToken: string, idToken?: string, apiUrl?: string, apiKey?: string): Promise<GoogleAuthResponse> {
    try {
      if (!apiUrl) {
        throw new Error('API URL is required for backend verification');
      }
      
      const response = await fetch(`${apiUrl}/auth/google`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': apiKey || '',
        },
        body: JSON.stringify({
          accessToken,
          idToken,
        }),
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Google Sign-In failed' }));
        throw new Error(error.message || 'Failed to authenticate with Google');
      }

      const authData: GoogleAuthResponse = await response.json();
      return authData;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Network error during Google Sign-In');
    }
  }

  /**
   * Revoke Google access token
   */
  async revokeToken(accessToken: string): Promise<void> {
    try {
      await fetch(`https://oauth2.googleapis.com/revoke?token=${accessToken}`, {
        method: 'POST',
      });
    } catch (error) {
      console.error('Failed to revoke Google token:', error);
      // Don't throw - token revocation is not critical
    }
  }
}

// Create and export the service instance
const googleAuthServiceInstance = new GoogleAuthService();

// Verify the instance was created
if (!googleAuthServiceInstance) {
  console.error('Failed to create GoogleAuthService instance');
}

export const googleAuthService = googleAuthServiceInstance;
