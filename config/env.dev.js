// Development Environment Configuration
module.exports = {
  ENV: 'dev',
  API_URL: 'http://localhost:3000/api',
  API_KEY: 'dev-api-key-here',
  DEBUG: true,
  LOG_LEVEL: 'debug',
  APP_NAME: 'app-name-dev',
  APP_VERSION: '1.0.0',
  IOS_BUNDLE_IDENTIFIER: 'com.anonymous.appname.dev',
  ANDROID_PACKAGE: 'com.company.appname',
  // Google OAuth Configuration
  // Get these from Google Cloud Console: https://console.cloud.google.com/
  // Step 1: Go to Google Cloud Console → APIs & Services → Credentials
  // Step 2: Create OAuth 2.0 Client IDs for Web, iOS, and Android
  // Step 3: Copy the Client IDs and paste them below
  GOOGLE_CLIENT_ID: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID || '505629394043-f60fek3p3ina3cmv875svcbe1ka4vskq.apps.googleusercontent.com',
  GOOGLE_IOS_CLIENT_ID: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || '505629394043-f60fek3p3ina3cmv875svcbe1ka4vskq.apps.googleusercontent.com', // Use same or create separate iOS client
  GOOGLE_ANDROID_CLIENT_ID: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID || '505629394043-f60fek3p3ina3cmv875svcbe1ka4vskq.apps.googleusercontent.com', // Use same or create separate Android client
  // Firebase Configuration
  // Get these from Firebase Console: https://console.firebase.google.com/
  // Project Settings → General → Your apps → Web app
  FIREBASE_API_KEY: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || 'YOUR_FIREBASE_API_KEY',
  FIREBASE_AUTH_DOMAIN: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || 'YOUR_PROJECT_ID.firebaseapp.com',
  FIREBASE_PROJECT_ID: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || 'YOUR_PROJECT_ID',
  FIREBASE_STORAGE_BUCKET: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || 'YOUR_PROJECT_ID.appspot.com',
  FIREBASE_MESSAGING_SENDER_ID: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || 'YOUR_MESSAGING_SENDER_ID',
  FIREBASE_APP_ID: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || 'YOUR_APP_ID',
};

