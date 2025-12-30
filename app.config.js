// Normalize environment name
let env = process.env.EXPO_PUBLIC_ENV || process.env.NODE_ENV || 'dev';
// Map common variations to our config file names
if (env === 'development') {
  env = 'dev';
} else if (env === 'production') {
  env = 'prod';
}

// Load environment-specific configuration
let envConfig = {};
try {
  envConfig = require(`./config/env.${env}.js`);
} catch (error) {
  console.warn(`Warning: Could not load config/env.${env}.js, using dev config`);
  envConfig = require('./config/env.dev.js');
}

module.exports = {
  expo: {
    name: envConfig.APP_NAME || 'app-name',
    slug: 'app-name',
    version: envConfig.APP_VERSION || '1.0.0',
    orientation: 'portrait',
    icon: './assets/images/icon.png',
    scheme: 'appname',
    userInterfaceStyle: 'automatic',
    newArchEnabled: true,
    ios: {
      supportsTablet: true,
      bundleIdentifier: envConfig.IOS_BUNDLE_IDENTIFIER || 'com.anonymous.appname',
    },
    android: {
      adaptiveIcon: {
        backgroundColor: '#E6F4FE',
        foregroundImage: './assets/images/android-icon-foreground.png',
        backgroundImage: './assets/images/android-icon-background.png',
        monochromeImage: './assets/images/android-icon-monochrome.png',
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
      package: envConfig.ANDROID_PACKAGE || 'com.anonymous.appname',
    },
    web: {
      output: 'static',
      favicon: './assets/images/favicon.png',
    },
    plugins: [
      'expo-router',
      'expo-secure-store',
      'expo-localization',
      'expo-local-authentication',
      [
        'expo-splash-screen',
        {
          image: './assets/images/splash-icon.png',
          imageWidth: 200,
          resizeMode: 'contain',
          backgroundColor: '#ffffff',
          dark: {
            backgroundColor: '#000000',
          },
        },
      ],
    ],
    experiments: {
      typedRoutes: true,
      reactCompiler: true,
    },
    extra: {
      env: envConfig.ENV,
      apiUrl: envConfig.API_URL,
      apiKey: envConfig.API_KEY,
      debug: envConfig.DEBUG,
      logLevel: envConfig.LOG_LEVEL,
      GOOGLE_CLIENT_ID: envConfig.GOOGLE_CLIENT_ID || '',
      GOOGLE_IOS_CLIENT_ID: envConfig.GOOGLE_IOS_CLIENT_ID || '',
      GOOGLE_ANDROID_CLIENT_ID: envConfig.GOOGLE_ANDROID_CLIENT_ID || '',
      // Firebase Configuration
      FIREBASE_API_KEY: envConfig.FIREBASE_API_KEY || '',
      FIREBASE_AUTH_DOMAIN: envConfig.FIREBASE_AUTH_DOMAIN || '',
      FIREBASE_PROJECT_ID: envConfig.FIREBASE_PROJECT_ID || '',
      FIREBASE_STORAGE_BUCKET: envConfig.FIREBASE_STORAGE_BUCKET || '',
      FIREBASE_MESSAGING_SENDER_ID: envConfig.FIREBASE_MESSAGING_SENDER_ID || '',
      FIREBASE_APP_ID: envConfig.FIREBASE_APP_ID || '',
    },
  },
};

