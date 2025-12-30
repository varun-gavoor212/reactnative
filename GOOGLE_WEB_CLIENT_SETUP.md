# Quick Fix: Create Web OAuth Client

## The Problem
You're seeing: `redirect url=appname://auth/googleflowName=GeneraOauthFlow`

**Why?** Android OAuth clients don't support custom redirect URIs. You need a **Web** OAuth client.

## Solution (5 minutes)

### 1. Create Web OAuth Client

Go to: https://console.cloud.google.com/apis/credentials

1. Click **+ CREATE CREDENTIALS** → **OAuth client ID**
2. Application type: **Web application**
3. Name: `App Name Web Client`
4. **Authorized redirect URIs** → Click **+ ADD URI**
5. Add this URI:
   ```
   appname://auth/google
   ```
6. Click **CREATE**
7. **Copy the Client ID** (looks like: `123456789-abc123.apps.googleusercontent.com`)

### 2. Update Config File

Edit `config/env.dev.js`:

Replace this line:
```javascript
GOOGLE_CLIENT_ID: '505629394043-f60fek3p3ina3cmv875svcbe1ka4vskq.apps.googleusercontent.com',
```

With your NEW Web Client ID:
```javascript
GOOGLE_CLIENT_ID: 'YOUR_NEW_WEB_CLIENT_ID.apps.googleusercontent.com',
```

### 3. Restart App

```bash
npx expo start --clear
npm run android:dev
```

## Why This Works

- **Android Client ID**: Used for package verification (you already have this ✅)
- **Web Client ID**: Required for custom redirect URIs like `appname://auth/google` ✅
- **Both are needed**: Android ID for verification, Web ID for OAuth flow

## Current Setup

- ✅ Android Client ID: `505629394043-f60fek3p3ina3cmv875svcbe1ka4vskq.apps.googleusercontent.com`
- ❌ Web Client ID: **NEED TO CREATE THIS**

After creating the Web Client ID and updating the config, Google Sign-In will work!





