import { DarkTheme, DefaultTheme, ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { ThemeProvider, useTheme } from '@/contexts/ThemeContext';
import { LocaleProvider } from '@/contexts/LocaleContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

function RootLayoutNav() {
  const { theme } = useTheme();
  const segments = useSegments();
  const router = useRouter();
  const { isAuthenticated, isLoading, isOTPVerified } = useAuth();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const isAuthScreen = segments[0] === 'login' || segments[0] === 'register';
    const isOTPScreen = segments[0] === 'otp-verify';

    if (!isAuthenticated && !inAuthGroup && !isAuthScreen && !isOTPScreen) {
      // Redirect to login if not authenticated and not on auth/OTP screens
      router.replace('/login');
    } else if (isAuthenticated && !isOTPVerified && !isOTPScreen && !isAuthScreen) {
      // Redirect to OTP verification if authenticated but OTP not verified
      router.replace('/otp-verify');
    } else if (isAuthenticated && isOTPVerified && (inAuthGroup || isAuthScreen || isOTPScreen)) {
      // Redirect to main app if authenticated, OTP verified, and trying to access auth/OTP screens
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, isLoading, isOTPVerified, segments, router]);

  return (
    <NavigationThemeProvider value={theme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ headerShown: false }} />
        <Stack.Screen name="otp-verify" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
    </NavigationThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <AuthProvider>
          <RootLayoutNav />
        </AuthProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
