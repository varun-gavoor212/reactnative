# 🚨 CRITICAL: Rebuild Required for Firebase

## ⚠️ Current Issue

Your app is running in **development mode without native modules**. Firebase requires **native modules** that are only available after a full rebuild.

## ✅ Solution: Full Native Rebuild

### Step 1: Stop Current Dev Server

Press `Ctrl+C` in the terminal where Expo is running.

### Step 2: Clean and Rebuild Native Code

```bash
# This regenerates android/ directory with native modules
npx expo prebuild --clean
```

**Expected output:**
- ✅ Regenerates `android/` directory
- ✅ Copies `google-services.json` automatically (via postprebuild script)
- ✅ Links Firebase native modules

### Step 3: Build and Run Native App

```bash
# This builds the native Android app with Firebase SDK
npx expo run:android
```

**This will:**
- ✅ Compile native Android code
- ✅ Link Firebase native modules
- ✅ Initialize Firebase from `google-services.json`
- ✅ Install and launch the app

## 📋 Complete Command Sequence

Run these commands **in order**:

```bash
# 1. Stop current server (Ctrl+C if running)

# 2. Clean and regenerate native code
npx expo prebuild --clean

# 3. Build and run native app
npx expo run:android
```

## ✅ Success Indicators

After rebuilding, you should see in console:
```
✅ Firebase App found: [DEFAULT]
✅ Firebase Auth modules loaded successfully
```

**NOT** this error:
```
❌ Firebase App not initialized
```

## 🔍 Why This Is Needed

- **Current mode**: Expo Go / Development build (no native modules)
- **Required mode**: Native build with Firebase SDK compiled in
- **Difference**: Native modules are compiled into the app binary, not loaded at runtime

## ⚠️ Important Notes

1. **Don't use `expo start`** - Use `npx expo run:android` instead
2. **First build takes longer** - Native compilation takes time
3. **Must rebuild after changes** - Any native config changes require rebuild

## 🐛 If Still Not Working

1. **Verify files exist:**
   ```bash
   ls -la android/app/google-services.json
   ```

2. **Check package names match:**
   ```bash
   grep applicationId android/app/build.gradle
   grep package_name android/app/google-services.json
   ```

3. **Full clean:**
   ```bash
   rm -rf android ios .expo
   npx expo prebuild --clean
   npx expo run:android
   ```
