# Environment Variables Setup (.env)

This project uses `.env` file to manage Firebase and other configuration credentials.

## Quick Start

### Option 1: Extract from google-services.json (Recommended for Android)

If you have `android/app/google-services.json` file:

```bash
npm run extract-firebase-config
```

This will automatically extract Firebase credentials from `google-services.json` and update your `.env` file.

### Option 2: Manual Setup

1. Copy the example file:
   ```bash
   cp .env.example .env
   ```

2. Get Firebase credentials from [Firebase Console](https://console.firebase.google.com/):
   - Go to **Project Settings** → **General** → **Your apps**
   - Select your **Web app** (or Android app)
   - Copy the configuration values

3. Update `.env` file with your Firebase credentials:
   ```env
   EXPO_PUBLIC_FIREBASE_API_KEY=your-api-key-here
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   EXPO_PUBLIC_FIREBASE_APP_ID=your-app-id
   ```

## Environment Variables

### Firebase Configuration

| Variable | Description | Where to Find |
|----------|-------------|---------------|
| `EXPO_PUBLIC_FIREBASE_API_KEY` | Firebase API Key | Firebase Console → Project Settings → General → Web app config |
| `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase Auth Domain | Usually: `YOUR_PROJECT_ID.firebaseapp.com` |
| `EXPO_PUBLIC_FIREBASE_PROJECT_ID` | Firebase Project ID | Firebase Console → Project Settings → General |
| `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase Storage Bucket | Usually: `YOUR_PROJECT_ID.appspot.com` |
| `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Messaging Sender ID | Firebase Console → Project Settings → Cloud Messaging |
| `EXPO_PUBLIC_FIREBASE_APP_ID` | Firebase App ID | Firebase Console → Project Settings → General → Your apps |

### Google OAuth (Optional)

| Variable | Description | Where to Find |
|----------|-------------|---------------|
| `EXPO_PUBLIC_GOOGLE_CLIENT_ID` | Google OAuth Client ID | [Google Cloud Console](https://console.cloud.google.com/) → APIs & Services → Credentials |
| `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID` | iOS OAuth Client ID | Google Cloud Console → Credentials → iOS OAuth Client |
| `EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID` | Android OAuth Client ID | Google Cloud Console → Credentials → Android OAuth Client |

### Environment

| Variable | Description | Values |
|----------|-------------|--------|
| `EXPO_PUBLIC_ENV` | Current environment | `dev`, `qa`, `prod` |

## How It Works

1. **`.env` file** - Contains your actual credentials (gitignored, not committed)
2. **`.env.example`** - Template file (committed to git)
3. **`config/env.*.js`** - Environment-specific config files that read from `.env`
4. **`app.config.js`** - Expo config that uses the env config files

The flow is:
```
.env → config/env.*.js → app.config.js → App
```

## Security Notes

- ✅ `.env` is in `.gitignore` - your credentials won't be committed
- ✅ `.env.example` is committed - serves as a template
- ⚠️ Never commit `.env` file with real credentials
- ⚠️ Use different credentials for dev/qa/prod environments

## Troubleshooting

### Firebase not working?

1. **Check if `.env` exists:**
   ```bash
   ls -la .env
   ```

2. **Verify credentials are set:**
   ```bash
   cat .env | grep FIREBASE
   ```

3. **Extract from google-services.json:**
   ```bash
   npm run extract-firebase-config
   ```

4. **Restart Expo dev server:**
   ```bash
   npx expo start --clear
   ```

### Environment variables not loading?

- Make sure variable names start with `EXPO_PUBLIC_` prefix
- Restart the Expo dev server after changing `.env`
- Check that `config/env.*.js` files are reading from `process.env.EXPO_PUBLIC_*`

## Files

- `.env` - Your local environment variables (gitignored)
- `.env.example` - Template file (committed)
- `scripts/extract-firebase-config.js` - Script to extract Firebase config from google-services.json
- `config/env.dev.js` - Development environment config
- `config/env.qa.js` - QA environment config
- `config/env.prod.js` - Production environment config



