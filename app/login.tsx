import { LottieLoader } from '@/components/lottie-loader';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { biometricService } from '@/services/biometric.service';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isBiometricLoading, setIsBiometricLoading] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [biometricType, setBiometricType] = useState<string | null>(null);
  const { login, loginWithGoogle } = useAuth();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const checkBiometricStatus = async () => {
    try {
      console.log('[LoginScreen] Checking biometric status...');
      const { available, biometryType } = await biometricService.isAvailable();
      console.log('[LoginScreen] Biometric available:', available, 'Type:', biometryType);
      setBiometricAvailable(available);
      setBiometricType(biometryType);
      
      if (available) {
        const enabled = await biometricService.isEnabled();
        console.log('[LoginScreen] Biometric enabled:', enabled);
        setBiometricEnabled(enabled);
        
        // Immediately trigger prompt after checking status
        // This ensures it happens even on app open
        setTimeout(async () => {
          if (enabled) {
            console.log('[LoginScreen] Auto-triggering biometric login after status check...');
            handleBiometricLogin();
          } else {
            console.log('[LoginScreen] Prompting for biometric (not enabled) after status check...');
            try {
              await biometricService.authenticate(
                `Use ${biometricService.getBiometricTypeName(biometryType)} to continue`
              );
            } catch (error) {
              console.log('[LoginScreen] Biometric prompt cancelled');
            }
          }
        }, 800);
      } else {
        setBiometricEnabled(false);
      }
    } catch (error) {
      console.error('[LoginScreen] Error checking biometric status:', error);
      setBiometricAvailable(false);
      setBiometricEnabled(false);
    }
  };

  const handleBiometricLogin = useCallback(async () => {
    console.log('[LoginScreen] handleBiometricLogin called - Available:', biometricAvailable, 'Enabled:', biometricEnabled);
    if (!biometricAvailable || !biometricEnabled) {
      console.log('[LoginScreen] Biometric login skipped - not available or not enabled');
      return;
    }

    setIsBiometricLoading(true);
    try {
      console.log('[LoginScreen] Starting biometric authentication...');
      const credentials = await biometricService.authenticateAndGetCredentials(
        `Use ${biometricService.getBiometricTypeName(biometricType)} to login`
      );

      if (credentials) {
        console.log('[LoginScreen] Biometric authentication successful, logging in...');
        // Auto-fill email and password
        setEmail(credentials.email);
        setPassword(credentials.password);
        
        // Perform login
        await login(credentials);
      } else {
        console.log('[LoginScreen] Biometric authentication cancelled or failed');
        // User cancelled or authentication failed
        // Don't show error if user cancelled
      }
    } catch (error) {
      console.error('[LoginScreen] Biometric login error:', error);
      Alert.alert(
        'Biometric Login Failed',
        error instanceof Error ? error.message : 'Failed to authenticate with biometrics'
      );
    } finally {
      setIsBiometricLoading(false);
    }
  }, [biometricAvailable, biometricEnabled, biometricType, login]);

  // Check biometric availability and status on mount and when screen is focused
  useFocusEffect(
    useCallback(() => {
      console.log('[LoginScreen] Screen focused - checking biometric status...');
      // Small delay to ensure screen is fully rendered
      const timer = setTimeout(() => {
        checkBiometricStatus();
      }, 100);
      return () => clearTimeout(timer);
    }, [])
  );

  // Auto-trigger biometric prompt every time screen is focused (if biometrics available)
  useEffect(() => {
    console.log('[LoginScreen] Biometric status updated - Available:', biometricAvailable, 'Enabled:', biometricEnabled);
    
    if (biometricAvailable) {
      // Always prompt for biometric authentication when biometrics become available
      // Longer delay to ensure screen is fully rendered and auth check is complete
      const timer = setTimeout(async () => {
        if (biometricEnabled) {
          // Biometrics enabled - authenticate and login automatically
          console.log('[LoginScreen] Auto-triggering biometric login (enabled)...');
          handleBiometricLogin();
        } else {
          // Biometrics available but not enabled - still prompt for authentication
          // User can authenticate, then enter credentials manually
          console.log('[LoginScreen] Prompting for biometric authentication (not enabled yet)...');
          try {
            const authenticated = await biometricService.authenticate(
              `Use ${biometricService.getBiometricTypeName(biometricType)} to continue`
            );
            if (authenticated) {
              console.log('[LoginScreen] Biometric authentication successful - please enter credentials');
              // User authenticated successfully - they can now enter email/password
              // Optionally, we could show a message or highlight the form
            } else {
              console.log('[LoginScreen] Biometric authentication cancelled or failed');
            }
          } catch (error) {
            console.log('[LoginScreen] Biometric authentication error:', error);
          }
        }
      }, 1000); // Increased delay to ensure everything is ready
      return () => clearTimeout(timer);
    }
  }, [biometricAvailable, biometricEnabled, biometricType, handleBiometricLogin]);

  const handleEnableBiometric = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please enter your email and password first');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    const biometricName = biometricService.getBiometricTypeName(biometricType);
    Alert.alert(
      `Enable ${biometricName}?`,
      `Would you like to enable ${biometricName} authentication for faster login next time?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Enable',
          onPress: async () => {
            try {
              await biometricService.enable({ email: email.trim(), password });
              setBiometricEnabled(true);
              Alert.alert('Success!', `${biometricName} authentication enabled successfully!`);
            } catch (error) {
              Alert.alert(
                'Error',
                error instanceof Error ? error.message : 'Failed to enable biometric authentication'
              );
            }
          },
        },
      ]
    );
  };

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    try {
      await login({ email: email.trim(), password });
      
      // After successful login, offer to enable biometric if available and not already enabled
      if (biometricAvailable && !biometricEnabled) {
        // Small delay to let navigation happen
        setTimeout(() => {
          handleEnableBiometric();
        }, 1000);
      }
    } catch (error) {
      Alert.alert(
        'Login Failed',
        error instanceof Error ? error.message : 'An error occurred. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      await loginWithGoogle();
    } catch (error) {
      Alert.alert(
        'Google Sign-In Failed',
        error instanceof Error ? error.message : 'An error occurred. Please try again.'
      );
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        <ThemedView style={styles.content}>
          <ThemedView style={styles.header}>
            <ThemedText type="title" style={styles.title}>
              Welcome Back
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Sign in to continue to your account
            </ThemedText>
          </ThemedView>

          <ThemedView style={styles.form}>
            <ThemedView style={styles.inputContainer}>
              <ThemedText style={styles.label}>Email</ThemedText>
              <TextInput
                style={[
                  styles.input,
                  { color: colors.text, borderColor: colors.tabIconDefault },
                ]}
                placeholder="Enter your email"
                placeholderTextColor={colors.tabIconDefault}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isLoading}
              />
            </ThemedView>

            <ThemedView style={styles.inputContainer}>
              <ThemedText style={styles.label}>Password</ThemedText>
              <TextInput
                style={[
                  styles.input,
                  { color: colors.text, borderColor: colors.tabIconDefault },
                ]}
                placeholder="Enter your password"
                placeholderTextColor={colors.tabIconDefault}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isLoading}
              />
            </ThemedView>

            {/* Biometric Login Button */}
            {biometricAvailable && biometricEnabled && (
              <TouchableOpacity
                style={[
                  styles.biometricButton,
                  { borderColor: colors.tabIconDefault, backgroundColor: colors.background },
                ]}
                onPress={handleBiometricLogin}
                disabled={isLoading || isGoogleLoading || isBiometricLoading}>
                {isBiometricLoading ? (
                  <LottieLoader size={24} useNativeLoader={true} />
                ) : (
                  <>
                    <ThemedText style={styles.biometricIcon}>
                      {biometricType === 'FaceID' ? '👤' : '👆'}
                    </ThemedText>
                    <ThemedText style={[styles.biometricButtonText, { color: colors.text }]}>
                      Login with {biometricService.getBiometricTypeName(biometricType)}
                    </ThemedText>
                  </>
                )}
              </TouchableOpacity>
            )}

            {/* Show divider only if biometric button is shown */}
            {biometricAvailable && biometricEnabled && (
              <ThemedView style={styles.divider}>
                <ThemedView style={styles.dividerLine} />
                <ThemedText style={styles.dividerText}>OR</ThemedText>
                <ThemedView style={styles.dividerLine} />
              </ThemedView>
            )}

            <TouchableOpacity
              style={[styles.button, { backgroundColor: colors.tint }]}
              onPress={handleLogin}
              disabled={isLoading || isGoogleLoading || isBiometricLoading}>
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <ThemedText style={styles.buttonText}>Sign In</ThemedText>
              )}
            </TouchableOpacity>

            <ThemedView style={styles.divider}>
              <ThemedView style={styles.dividerLine} />
              <ThemedText style={styles.dividerText}>OR</ThemedText>
              <ThemedView style={styles.dividerLine} />
            </ThemedView>

            <TouchableOpacity
              style={[styles.googleButton, { borderColor: colors.tabIconDefault }]}
              onPress={handleGoogleSignIn}
              disabled={isLoading || isGoogleLoading || isBiometricLoading}>
              {isGoogleLoading ? (
                <ActivityIndicator color={colors.text} />
              ) : (
                <>
                  <ThemedText style={styles.googleButtonText}>🔵</ThemedText>
                  <ThemedText style={[styles.googleButtonText, { color: colors.text }]}>
                    Continue with Google
                  </ThemedText>
                </>
              )}
            </TouchableOpacity>

            <ThemedView style={styles.footer}>
              <ThemedText style={styles.footerText}>Don&apos;t have an account? </ThemedText>
              <TouchableOpacity
                onPress={() => router.push('/register')}
                disabled={isLoading}>
                <ThemedText style={[styles.link, { color: colors.tint }]}>
                  Sign Up
                </ThemedText>
              </TouchableOpacity>
            </ThemedView>

          </ThemedView>
        </ThemedView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
    textAlign: 'center',
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 48,
  },
  button: {
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    minHeight: 48,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  dividerText: {
    marginHorizontal: 10,
    fontSize: 14,
    opacity: 0.5,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    marginTop: 10,
    minHeight: 48,
    gap: 8,
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    fontSize: 14,
  },
  link: {
    fontSize: 14,
    fontWeight: '600',
  },
  biometricButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    marginTop: 10,
    marginBottom: 10,
    minHeight: 48,
    gap: 8,
  },
  biometricIcon: {
    fontSize: 20,
  },
  biometricButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

