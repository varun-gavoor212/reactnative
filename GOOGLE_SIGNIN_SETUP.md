# Google Sign-In Integration Setup Guide

## Overview

Google Sign-In has been integrated into the application using Expo AuthSession. This allows users to sign in with their Google account and automatically extract their profile information.

## Features Implemented

✅ Google OAuth integration using Expo AuthSession  
✅ Callback functions to receive user ID and access token  
✅ Extract user profile details (email, name, picture)  
✅ Google Sign-In buttons on Login and Register screens  
✅ Secure token storage  
✅ Platform-specific client ID support (iOS/Android/Web)

## Setup Instructions

### 1. Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable **Google+ API** or **Google Identity API**
4. Go to **Credentials** → **Create Credentials** → **OAuth client ID**
5. Configure OAuth consent screen if prompted
6. Create OAuth client IDs for:
   - **Web application** (for web platform)
   - **iOS application** (for iOS - use your bundle identifier)
   - **Android application** (for Android - use your package name and SHA-1 certificate fingerprint)

### 2. Get Your Client IDs

After creating OAuth clients, you'll get:
- **Web Client ID**: `xxxxx.apps.googleusercontent.com`
- **iOS Client ID**: `xxxxx-ios.apps.googleusercontent.com`
- **Android Client ID**: `xxxxx-android.apps.googleusercontent.com`

### 3. Configure Environment Variables

Update your environment configuration files:

#### For Development (`config/env.dev.js`):
```javascript
module.exports = {
  // ... other config
  GOOGLE_CLIENT_ID: 'your-web-client-id.apps.googleusercontent.com',
  GOOGLE_IOS_CLIENT_ID: 'your-ios-client-id.apps.googleusercontent.com',
  GOOGLE_ANDROID_CLIENT_ID: 'your-android-client-id.apps.googleusercontent.com',
};
```

#### Or use Environment Variables:
Create a `.env` file or set environment variables:
```bash
EXPO_PUBLIC_GOOGLE_CLIENT_ID=your-web-client-id.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=your-ios-client-id.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=your-android-client-id.apps.googleusercontent.com
```

### 4. Configure Redirect URIs

In Google Cloud Console, add these redirect URIs:

**For iOS:**
```
appname://auth/google
```

**For Android:**
```
appname://auth/google
```

**For Web:**
```
http://localhost:8081/auth/google
https://your-domain.com/auth/google
```

### 5. Get Android SHA-1 Certificate Fingerprint

For Android, you need to add your app's SHA-1 fingerprint:

```bash
# Debug keystore
keytool -list -v -keystore android/app/debug.keystore -alias androiddebugkey -storepass android -keypass android

# Release keystore (if you have one)
keytool -list -v -keystore android/app/your-release-key.keystore -alias your-key-alias
```

Copy the SHA-1 fingerprint and add it to your Android OAuth client in Google Cloud Console.

### 6. Rebuild Native Code

After configuring, rebuild your app:

```bash
# Android
npx expo prebuild --clean --platform android
npm run android:dev

# iOS
npx expo prebuild --clean --platform ios
cd ios && pod install && cd ..
npm run ios:dev
```

## How It Works

### Authentication Flow

1. User clicks "Continue with Google" button
2. App opens Google OAuth consent screen
3. User grants permissions
4. Google redirects back with access token and ID token
5. App fetches user profile from Google API
6. User profile is extracted (ID, email, name, picture)
7. Tokens are stored securely
8. User is logged in and redirected to main app

### Callback Functions

The integration provides these callbacks:

#### `signIn()` - Main Sign-In Function
```typescript
const googleAuth = await googleAuthService.signIn();
// Returns: { user, token, accessToken, idToken }
```

#### `getUserInfo(accessToken)` - Extract Profile
```typescript
const userInfo = await googleAuthService.getUserInfo(accessToken);
// Returns: { id, email, name, given_name, family_name, picture, verified_email }
```

#### `signInWithBackend(accessToken, idToken)` - Backend Verification
```typescript
// Recommended for production - verify tokens on your backend
const verifiedAuth = await googleAuthService.signInWithBackend(
  accessToken,
  idToken,
  apiUrl,
  apiKey
);
```

## User Profile Details Extracted

The following user information is automatically extracted:

- **User ID**: Google user ID
- **Email**: User's Google email address
- **Name**: Full name (or constructed from given_name + family_name)
- **Given Name**: First name
- **Family Name**: Last name
- **Picture**: Profile picture URL
- **Verified Email**: Whether email is verified

## Access Token and ID Token

### Access Token
- Used to access Google APIs (e.g., fetch user profile)
- Short-lived (typically 1 hour)
- Stored in `GoogleAuthResponse.accessToken`

### ID Token
- Contains user identity information
- Can be verified on your backend
- Stored in `GoogleAuthResponse.idToken`

### App Token
- Your app's authentication token
- Stored securely using Expo SecureStore
- Used for subsequent API calls

## Backend Integration (Recommended)

For production, verify Google tokens on your backend:

### Backend Endpoint Expected:
```
POST /auth/google
Content-Type: application/json
X-API-Key: {your-api-key}

Body:
{
  "accessToken": "google-access-token",
  "idToken": "google-id-token"
}

Response:
{
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "name": "User Name"
  },
  "token": "your-app-token",
  "accessToken": "google-access-token",
  "idToken": "google-id-token"
}
```

### Enable Backend Verification

In `services/auth.service.ts`, uncomment the backend verification:

```typescript
async signInWithGoogle(): Promise<GoogleAuthResponse> {
  const googleAuth = await googleAuthService.signIn();
  
  // Uncomment to verify with backend
  const verifiedAuth = await googleAuthService.signInWithBackend(
    googleAuth.accessToken,
    googleAuth.idToken
  );
  
  // Use verifiedAuth instead of googleAuth
  return verifiedAuth;
}
```

## Testing

### Test Google Sign-In

1. Make sure Google Client IDs are configured
2. Run the app: `npm run start:dev`
3. Go to Login or Register screen
4. Click "Continue with Google"
5. Select a Google account
6. Grant permissions
7. You should be logged in automatically

### Troubleshooting

**Error: "Google Client ID is not configured"**
- Make sure you've set `GOOGLE_CLIENT_ID` in your environment config
- Check that `app.config.js` includes the Google config in `extra`

**Error: "Redirect URI mismatch"**
- Verify redirect URIs in Google Cloud Console match your app scheme
- Check that scheme in `app.config.js` matches: `scheme: 'appname'`

**Error: "Network error"**
- Check internet connection
- Verify Google APIs are enabled in Google Cloud Console

**iOS: Sign-In doesn't work**
- Make sure iOS Client ID is configured
- Verify bundle identifier matches in Google Cloud Console
- Check that redirect URI includes your bundle identifier

**Android: Sign-In doesn't work**
- Make sure Android Client ID is configured
- Verify package name matches in Google Cloud Console
- Add SHA-1 certificate fingerprint to Google Cloud Console
- Check that redirect URI matches your package name

## Files Modified/Created

- `services/google-auth.service.ts` - Google OAuth service
- `services/auth.service.ts` - Added `signInWithGoogle()` method
- `contexts/AuthContext.tsx` - Added `loginWithGoogle()` function
- `types/auth.ts` - Added Google auth types
- `app/login.tsx` - Added Google Sign-In button
- `app/register.tsx` - Added Google Sign-In button
- `app.config.js` - Added Google OAuth configuration
- `config/env.dev.js` - Added Google Client ID placeholders

## Security Considerations

1. **Never commit Client IDs** to public repositories
2. **Use environment variables** for sensitive data
3. **Verify tokens on backend** in production
4. **Use HTTPS** for all API calls
5. **Store tokens securely** (already using Expo SecureStore)
6. **Revoke tokens** on logout (optional but recommended)

## Next Steps

1. Configure Google OAuth credentials
2. Set environment variables
3. Test Google Sign-In flow
4. (Optional) Implement backend token verification
5. (Optional) Add token refresh logic
6. (Optional) Add Google Sign-Out functionality

## Support

For issues or questions:
- Check [Expo AuthSession Docs](https://docs.expo.dev/guides/authentication/#google)
- Check [Google OAuth Docs](https://developers.google.com/identity/protocols/oauth2)
- Review error messages in console





