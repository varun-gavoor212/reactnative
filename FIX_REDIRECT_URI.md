# Fix: Redirect URI Error

## Problem
You're seeing: `redirect url=appname://auth/googleflowName=GeneraOauthFlow`

This happens because **Android OAuth clients don't support custom redirect URIs**.

## Solution: Create a Web OAuth Client

For custom redirect URIs like `appname://auth/google`, you need a **Web** OAuth client.

### Step 1: Create Web OAuth Client in Google Cloud Console

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to **APIs & Services** → **Credentials**
3. Click **+ CREATE CREDENTIALS** → **OAuth client ID**
4. Select **Web application**
5. Name it: `Your App Web Client`
6. Under **Authorized redirect URIs**, click **+ ADD URI** and add:
   ```
   appname://auth/google
   ```
7. Click **CREATE**
8. **Copy the Client ID** (it will look like: `123456789-abc123.apps.googleusercontent.com`)

### Step 2: Update Your Config

Edit `config/env.dev.js` and replace `GOOGLE_CLIENT_ID` with your **Web** Client ID:

```javascript
GOOGLE_CLIENT_ID: 'YOUR_WEB_CLIENT_ID_HERE.apps.googleusercontent.com',
```

Keep your Android Client ID for `GOOGLE_ANDROID_CLIENT_ID` (it's still used for verification).

### Step 3: Restart and Test

```bash
npx expo start --clear
npm run android:dev
```

## Why This Happens

- **Android OAuth clients**: Use package name + SHA-1 for verification (no custom redirect URIs)
- **Web OAuth clients**: Support custom redirect URIs like `appname://auth/google`
- **For mobile apps**: We use Web client ID for the OAuth flow, but Android client ID can still be used for additional verification

## Quick Fix

1. Create Web OAuth client
2. Add redirect URI: `appname://auth/google`
3. Copy Web Client ID
4. Update `GOOGLE_CLIENT_ID` in `config/env.dev.js`
5. Restart app





