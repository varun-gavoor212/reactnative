# Firebase Setup Guide

## ✅ What's Been Configured

1. **Google Services Gradle Plugin** - Added to `android/build.gradle`
2. **Firebase SDK Dependencies** - Added to `android/app/build.gradle`
3. **Package Name** - Set to `com.company.appname` in `app.json`

## 📋 Next Steps

### 1. Download `google-services.json`

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click on the Android app you created
4. Download the `google-services.json` file
5. Place it in: `android/app/google-services.json`

**Important:** The file must be named exactly `google-services.json` and placed in `android/app/` directory.

### 2. Verify Package Name

Make sure the package name in Firebase Console matches:
- **Package Name:** `com.company.appname`

### 3. Sync Gradle Files

After adding `google-services.json`, sync your Android project:

```bash
cd android
./gradlew clean
cd ..
```

### 4. Rebuild the App

```bash
npx expo prebuild --clean
npx expo run:android
```

## 📁 File Structure

```
android/
├── build.gradle          ✅ Google Services plugin added
└── app/
    ├── build.gradle      ✅ Firebase dependencies added
    └── google-services.json  ⚠️ You need to add this file
```

## 🔍 Verification

After setup, you can verify Firebase is working by checking:

1. **Build Success** - App should build without errors
2. **Firebase Initialization** - Check logs for Firebase initialization messages
3. **Test Firebase Features** - Try using Firebase Auth or Firestore

## 📝 Notes

- The Firebase SDK is already installed via npm (`@react-native-firebase/app`, `@react-native-firebase/auth`, `@react-native-firebase/firestore`)
- The Gradle configuration will automatically link the native Firebase SDKs
- Make sure `google-services.json` is in the correct location before building

## 🐛 Troubleshooting

### Error: "File google-services.json is missing"
- Make sure you downloaded `google-services.json` from Firebase Console
- Place it in `android/app/google-services.json`
- File name must be exactly `google-services.json`

### Error: "Package name mismatch"
- Verify package name in Firebase Console matches `com.company.appname`
- Check `app.json` has `"package": "com.company.appname"` under `android`
- Check `android/app/build.gradle` has `applicationId 'com.company.appname'`

### Build Errors
- Run `npx expo prebuild --clean` to regenerate native files
- Make sure all Gradle files are saved
- Try `cd android && ./gradlew clean` then rebuild

