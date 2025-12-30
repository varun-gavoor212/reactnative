// QA Environment Configuration
module.exports = {
  ENV: 'qa',
  API_URL: 'https://qa-api.example.com/api',
  API_KEY: 'qa-api-key-here',
  DEBUG: true,
  LOG_LEVEL: 'info',
  APP_NAME: 'app-name-qa',
  APP_VERSION: '1.0.0',
  IOS_BUNDLE_IDENTIFIER: 'com.anonymous.appname.qa',
  ANDROID_PACKAGE: 'com.anonymous.appname.qa',
  // Google OAuth Configuration for QA
  GOOGLE_CLIENT_ID: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID || 'YOUR_WEB_CLIENT_ID_HERE.apps.googleusercontent.com',
  GOOGLE_IOS_CLIENT_ID: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || 'YOUR_IOS_CLIENT_ID_HERE.apps.googleusercontent.com',
  GOOGLE_ANDROID_CLIENT_ID: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID || 'YOUR_ANDROID_CLIENT_ID_HERE.apps.googleusercontent.com',
};

