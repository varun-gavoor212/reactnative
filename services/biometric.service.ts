import type { LoginCredentials } from '@/types/auth';
import * as SecureStore from 'expo-secure-store';

// Try to import expo-local-authentication with error handling
// The native module may not be available if the app hasn't been rebuilt
let LocalAuthentication: any = null;
try {
  LocalAuthentication = require('expo-local-authentication');
  console.log('✅ expo-local-authentication module loaded successfully');
} catch (error) {
  console.warn('⚠️ expo-local-authentication not available. Native module may need to be rebuilt.');
  console.warn('💡 Run: npx expo prebuild && npx expo run:android (or run:ios)');
  console.warn('💡 Or use Expo Go app which has native modules pre-installed');
}

// Use expo-local-authentication (recommended for Expo)
// This is the proper way to import Expo modules
const BIOMETRIC_ENABLED_KEY = 'biometric_enabled';
const BIOMETRIC_EMAIL_KEY = 'biometric_email';
const BIOMETRIC_PASSWORD_KEY = 'biometric_password';

class BiometricService {
  /**
   * Check if biometric authentication is available on the device
   */
  async isAvailable(): Promise<{ available: boolean; biometryType: string | null }> {
    // Check if LocalAuthentication module is available
    if (!LocalAuthentication) {
      console.warn('[BiometricService] expo-local-authentication native module not available');
      return { available: false, biometryType: null };
    }

    try {
      // Check if device has biometric hardware
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      if (!hasHardware) {
        return { available: false, biometryType: null };
      }

      // Check if biometrics are enrolled
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      if (!isEnrolled) {
        return { available: false, biometryType: null };
      }

      // Get supported authentication types
      const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
      let biometryType: string | null = null;
      
      // Map Expo's authentication types to our biometry types
      // AuthenticationType.FACIAL_RECOGNITION = 1, FINGERPRINT = 2
      if (supportedTypes.includes(1)) {
        biometryType = 'FaceID';
      } else if (supportedTypes.includes(2)) {
        biometryType = 'TouchID';
      } else {
        biometryType = 'Biometrics';
      }

      console.log('[BiometricService] Biometrics available:', biometryType);
      return { available: true, biometryType };
    } catch (error: any) {
      console.error('[BiometricService] Error checking availability:', error?.message || error);
      // If native module error, provide helpful message
      if (error?.message?.includes('native module') || error?.message?.includes('ExpoLocalAuthentication')) {
        console.warn('💡 Native module not found. Rebuild the app: npx expo prebuild && npx expo run:android');
        console.warn('💡 Or use Expo Go app which has native modules pre-installed');
      }
      return { available: false, biometryType: null };
    }
  }

  /**
   * Get the display name for the biometric type
   */
  getBiometricTypeName(biometryType: string | null): string {
    if (!biometryType) return 'Biometric';
    
    switch (biometryType) {
      case 'TouchID':
        return 'Touch ID';
      case 'FaceID':
        return 'Face ID';
      case 'Biometrics':
        return 'Biometric';
      default:
        return 'Biometric';
    }
  }

  /**
   * Check if biometric authentication is enabled for the user
   */
  async isEnabled(): Promise<boolean> {
    try {
      const enabled = await SecureStore.getItemAsync(BIOMETRIC_ENABLED_KEY);
      return enabled === 'true';
    } catch (error) {
      console.error('[BiometricService] Error checking if enabled:', error);
      return false;
    }
  }

  /**
   * Enable biometric authentication and save credentials
   */
  async enable(credentials: LoginCredentials): Promise<void> {
    try {
      // Save credentials securely
      await SecureStore.setItemAsync(BIOMETRIC_EMAIL_KEY, credentials.email);
      await SecureStore.setItemAsync(BIOMETRIC_PASSWORD_KEY, credentials.password);
      await SecureStore.setItemAsync(BIOMETRIC_ENABLED_KEY, 'true');
    } catch (error) {
      console.error('[BiometricService] Error enabling biometric:', error);
      throw new Error('Failed to enable biometric authentication');
    }
  }

  /**
   * Disable biometric authentication and remove saved credentials
   */
  async disable(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(BIOMETRIC_ENABLED_KEY);
      await SecureStore.deleteItemAsync(BIOMETRIC_EMAIL_KEY);
      await SecureStore.deleteItemAsync(BIOMETRIC_PASSWORD_KEY);
    } catch (error) {
      console.error('[BiometricService] Error disabling biometric:', error);
      throw new Error('Failed to disable biometric authentication');
    }
  }

  /**
   * Get saved credentials (if biometric is enabled)
   */
  async getSavedCredentials(): Promise<LoginCredentials | null> {
    try {
      const enabled = await this.isEnabled();
      if (!enabled) {
        return null;
      }

      const email = await SecureStore.getItemAsync(BIOMETRIC_EMAIL_KEY);
      const password = await SecureStore.getItemAsync(BIOMETRIC_PASSWORD_KEY);

      if (!email || !password) {
        // Clean up if credentials are missing
        await this.disable();
        return null;
      }

      return { email, password };
    } catch (error) {
      console.error('[BiometricService] Error getting saved credentials:', error);
      return null;
    }
  }

  /**
   * Authenticate using biometrics
   */
  async authenticate(promptMessage: string = 'Authenticate to continue'): Promise<boolean> {
    if (!LocalAuthentication) {
      console.warn('[BiometricService] expo-local-authentication native module not available');
      return false;
    }

    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage,
        cancelLabel: 'Cancel',
        disableDeviceFallback: false,
      });
      return result.success;
    } catch (error: any) {
      console.error('[BiometricService] Error during authentication:', error?.message || error);
      // If native module error, provide helpful message
      if (error?.message?.includes('native module') || error?.message?.includes('ExpoLocalAuthentication')) {
        console.warn('💡 Native module not found. Rebuild the app: npx expo prebuild && npx expo run:android');
      }
      return false;
    }
  }

  /**
   * Authenticate and get saved credentials
   */
  async authenticateAndGetCredentials(
    promptMessage: string = 'Authenticate to login'
  ): Promise<LoginCredentials | null> {
    try {
      // First check if biometric is enabled
      const enabled = await this.isEnabled();
      if (!enabled) {
        return null;
      }

      // Authenticate using biometrics
      const authenticated = await this.authenticate(promptMessage);
      if (!authenticated) {
        return null;
      }

      // Get saved credentials
      return await this.getSavedCredentials();
    } catch (error) {
      console.error('[BiometricService] Error in authenticateAndGetCredentials:', error);
      return null;
    }
  }
}

export const biometricService = new BiometricService();
