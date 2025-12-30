# Firebase Rebuild Instructions

## ⚠️ Current Issue

Firebase App is not initialized because:
1. The app hasn't been rebuilt after adding Firebase SDK
2. React Native Firebase requires native modules that are only available after rebuilding

## ✅ Solution: Rebuild the App

### Step 1: Verify google-services.json

Make sure `android/app/google-services.json` exists:

```bash
ls -la android/app/google-services.json
```

If it doesn't exist:
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to **Project Settings** → **General** → **Your apps**
4. Download `google-services.json` for your Android app
5. Place it in `android/app/google-services.json`

### Step 2: Clean and Rebuild

```bash
# Clean previous builds
npx expo prebuild --clean

# Rebuild and run on Android
npx expo run:android
```

### Step 3: Verify Firebase is Working

After rebuilding, check the console logs. You should see:
```
✅ Firebase App found: [DEFAULT]
✅ Firebase Auth modules loaded successfully
```

## Why Rebuild is Required?

React Native Firebase uses **native modules** that need to be:
1. Compiled into the native Android/iOS code
2. Linked with your app's native code
3. Initialized from `google-services.json` during build time

These steps only happen when you rebuild the app, not during regular Expo development.

## Troubleshooting

### Error: "google-services.json not found"
- Download it from Firebase Console
- Place it in `android/app/google-services.json`
- Make sure package name matches: `com.company.appname`

### Error: "Firebase App not initialized" after rebuild
- Check that `google-services.json` is valid JSON
- Verify package name matches in:
  - `app.json` → `android.package`
  - `android/app/build.gradle` → `applicationId`
  - `google-services.json` → `package_name`

### Still not working?
1. Clean everything:
   ```bash
   rm -rf android ios .expo
   npx expo prebuild --clean
   npx expo run:android
   ```

2. Check Firebase dependencies in `package.json`:
   ```bash
   npm list @react-native-firebase/app @react-native-firebase/auth
   ```

3. Verify Gradle configuration in `android/app/build.gradle`:
   - Google Services plugin applied
   - Firebase dependencies added

## Quick Checklist

- [ ] `google-services.json` exists in `android/app/`
- [ ] Package name matches in all config files
- [ ] Ran `npx expo prebuild --clean`
- [ ] Ran `npx expo run:android`
- [ ] Firebase modules load successfully (check console)



