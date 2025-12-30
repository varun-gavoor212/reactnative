// Production Environment Configuration
module.exports = {
  ENV: 'prod',
  API_URL: 'https://api.example.com/api',
  API_KEY: 'prod-api-key-here',
  DEBUG: false,
  LOG_LEVEL: 'error',
  APP_NAME: 'app-name',
  APP_VERSION: '1.0.0',
  IOS_BUNDLE_IDENTIFIER: 'com.anonymous.appname',
  ANDROID_PACKAGE: 'com.anonymous.appname',
  // Google OAuth Configuration for Production
  GOOGLE_CLIENT_ID: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID || 'YOUR_WEB_CLIENT_ID_HERE.apps.googleusercontent.com',
  GOOGLE_IOS_CLIENT_ID: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || 'YOUR_IOS_CLIENT_ID_HERE.apps.googleusercontent.com',
  GOOGLE_ANDROID_CLIENT_ID: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID || 'YOUR_ANDROID_CLIENT_ID_HERE.apps.googleusercontent.com',
};

