import React, { useState } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { OTPInput } from '@/components/otp-input';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';

// Static OTP code for validation (shown as hint)
const STATIC_OTP = '123456';

export default function OTPVerifyScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState('');
  const [resendTimer, setResendTimer] = useState(60); // 60 seconds = 1 minute
  const [canResend, setCanResend] = useState(false);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const params = useLocalSearchParams();
  const email = params.email as string || 'user@example.com';
  const { verifyOTP, isAuthenticated } = useAuth();

  // Redirect to login if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/login');
    }
  }, [isAuthenticated]);

  // Timer countdown effect
  React.useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setCanResend(true);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [resendTimer]);

  const handleOTPComplete = async (enteredOTP: string) => {
    setOtp(enteredOTP);
    
    setIsLoading(true);
    
    try {
      // Use verifyOTP from AuthContext
      const isValid = await verifyOTP(enteredOTP);
      
      if (isValid) {
        setIsLoading(false);
        // Navigate to home screen after successful verification
        router.replace('/(tabs)');
      } else {
        setIsLoading(false);
        Alert.alert(
          'Invalid OTP',
          'The OTP you entered is incorrect. Please try again.',
          [
            {
              text: 'Try Again',
              style: 'cancel',
            },
          ]
        );
      }
    } catch (error) {
      setIsLoading(false);
      Alert.alert(
        'Error',
        'Failed to verify OTP. Please try again.',
        [
          {
            text: 'OK',
            style: 'cancel',
          },
        ]
      );
    }
  };

  const handleResendOTP = () => {
    if (!canResend) {
      return;
    }

    // Reset timer
    setResendTimer(60);
    setCanResend(false);

    Alert.alert(
      'OTP Resent',
      `A new OTP has been sent to ${email}. Use code: ${STATIC_OTP}`,
      [{ text: 'OK' }]
    );
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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
              Verify OTP
            </ThemedText>
            <ThemedText style={[styles.subtitle, { color: colors.tabIconDefault }]}>
              Enter the 6-digit code sent to
            </ThemedText>
            <ThemedText style={[styles.email, { color: colors.text }]}>
              {email}
            </ThemedText>
          </ThemedView>

          <ThemedView style={styles.otpSection}>
            <OTPInput
              length={6}
              onComplete={handleOTPComplete}
              autoFocus={true}
            />
          </ThemedView>

          {isLoading && (
            <ThemedView style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.tint} />
              <ThemedText style={[styles.loadingText, { color: colors.tabIconDefault }]}>
                Verifying...
              </ThemedText>
            </ThemedView>
          )}

          <ThemedView style={styles.footer}>
            <ThemedText style={[styles.footerText, { color: colors.tabIconDefault }]}>
              Didn&apos;t receive the code?{' '}
            </ThemedText>
            {canResend ? (
              <TouchableOpacity onPress={handleResendOTP} disabled={isLoading}>
                <ThemedText style={[styles.resendLink, { color: colors.tint }]}>
                  Resend OTP
                </ThemedText>
              </TouchableOpacity>
            ) : (
              <ThemedView style={styles.timerContainer}>
                <ThemedText style={[styles.timerText, { color: colors.tabIconDefault }]}>
                  Resend in {formatTime(resendTimer)}
                </ThemedText>
              </ThemedView>
            )}
          </ThemedView>

          <ThemedView style={styles.hintContainer}>
            <ThemedText style={[styles.hintText, { color: colors.tabIconDefault }]}>
              💡 Hint: Use code {STATIC_OTP} for testing
            </ThemedText>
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
    padding: 20,
  },
  content: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  otpSection: {
    marginVertical: 30,
  },
  loadingContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    flexWrap: 'wrap',
  },
  footerText: {
    fontSize: 14,
    textAlign: 'center',
  },
  resendLink: {
    fontSize: 14,
    fontWeight: '600',
  },
  timerContainer: {
    marginLeft: 4,
  },
  timerText: {
    fontSize: 14,
    fontWeight: '500',
  },
  hintContainer: {
    marginTop: 30,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  hintText: {
    fontSize: 12,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

