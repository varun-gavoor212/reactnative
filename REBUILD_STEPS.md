# 🔄 Complete Rebuild Steps for Firebase

## ⚠️ Current Status

Firebase App is not initialized because the app needs to be rebuilt with native modules.

## ✅ Step-by-Step Rebuild

### Step 1: Ensure google-services.json is in place

```bash
# Copy to android/app/ if needed
npm run copy-google-services
```

### Step 2: Clean and Rebuild

```bash
# Clean previous builds and regenerate native code
npx expo prebuild --clean

# The postprebuild script will automatically copy google-services.json
# You should see: ✅ Copied google-services.json to android/app/
```

### Step 3: Build and Run

```bash
# Build and run on Android
npx expo run:android
```

## 📋 What Happens During Rebuild

1. **Prebuild** - Regenerates `android/` directory with native code
2. **Post-prebuild** - Automatically copies `google-services.json` to `android/app/`
3. **Build** - Compiles native modules including Firebase SDK
4. **Run** - Launches app with Firebase initialized

## ✅ Success Indicators

After rebuilding, you should see in console:
```
✅ Firebase App found: [DEFAULT]
✅ Firebase Auth modules loaded successfully
```

## 🐛 If Still Not Working

1. **Verify google-services.json exists:**
   ```bash
   ls -la android/app/google-services.json
   ```

2. **Check package names match:**
   ```bash
   grep applicationId android/app/build.gradle
   grep package_name android/app/google-services.json
   ```
   Both should show: `com.company.appname`

3. **Full clean rebuild:**
   ```bash
   rm -rf android ios .expo
   npx expo prebuild --clean
   npm run copy-google-services
   npx expo run:android
   ```

## 🎯 Quick Command

Run this single command to do everything:

```bash
npm run copy-google-services && npx expo prebuild --clean && npx expo run:android
```



