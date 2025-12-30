# Fix: Google Sign-In Method Not Found

## Issue
Error: `authService.signInWithGoogle is not a function` or `authServiceWithGogle is not a function`

## Solution

### Step 1: Clear All Caches
```bash
# Stop the dev server (Ctrl+C)

# Clear Metro bundler cache
rm -rf node_modules/.cache
rm -rf .expo

# Clear Android build cache
rm -rf android/app/build
rm -rf android/.gradle

# Clear watchman cache (if installed)
watchman watch-del-all 2>/dev/null || true
```

### Step 2: Restart Dev Server with Clear Cache
```bash
# Start with cleared cache
npx expo start --clear

# Or rebuild Android
npm run android:dev
```

### Step 3: Verify the Method Exists

The method `signInWithGoogle` is defined in `services/auth.service.ts` at line 232.

To verify it's working, check the console for the debug message:
- If you see: `"signInWithGoogle method is not available on authService"` - there's an import issue
- If you don't see that message - the method exists and the issue is elsewhere

### Step 4: Check Import Chain

Make sure the import chain is correct:
1. `services/auth.service.ts` exports `authService`
2. `contexts/AuthContext.tsx` imports `authService` from `@/services/auth.service`
3. `app/login.tsx` and `app/register.tsx` use `loginWithGoogle` from `useAuth()`

### Step 5: If Still Not Working

Try rebuilding native code:
```bash
npx expo prebuild --clean --platform android
npm run android:dev
```

## Verification

After restarting, the Google Sign-In button should work. The method is properly defined and exported:

```typescript
// In services/auth.service.ts
async signInWithGoogle(): Promise<GoogleAuthResponse> {
  // ... implementation
}

export const authService = new AuthService();
```

The error is likely due to:
1. Metro bundler cache
2. Hot reload not picking up the new method
3. Need to restart the app completely





