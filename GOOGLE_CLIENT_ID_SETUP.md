# How to Set Up Google Client IDs

## Quick Guide: Where to Add Google Client IDs

### Location: `config/env.dev.js` (and similar files for qa/prod)

You need to replace these placeholder values with your actual Google Client IDs:

```javascript
GOOGLE_CLIENT_ID: 'YOUR_WEB_CLIENT_ID_HERE.apps.googleusercontent.com',
GOOGLE_IOS_CLIENT_ID: 'YOUR_IOS_CLIENT_ID_HERE.apps.googleusercontent.com',
GOOGLE_ANDROID_CLIENT_ID: 'YOUR_ANDROID_CLIENT_ID_HERE.apps.googleusercontent.com',
```

## Step-by-Step: Getting Your Google Client IDs

### Step 1: Go to Google Cloud Console

1. Visit: https://console.cloud.google.com/
2. Sign in with your Google account
3. Create a new project (or select an existing one)

### Step 2: Enable Google Identity API

1. Go to **APIs & Services** → **Library**
2. Search for "Google Identity" or "Google+ API"
3. Click **Enable**

### Step 3: Configure OAuth Consent Screen

1. Go to **APIs & Services** → **OAuth consent screen**
2. Choose **External** (for testing) or **Internal** (for Google Workspace)
3. Fill in:
   - App name: Your app name
   - User support email: Your email
   - Developer contact: Your email
4. Click **Save and Continue**
5. Add scopes: `email`, `profile`, `openid`
6. Add test users (if External)
7. Click **Save and Continue**

### Step 4: Create OAuth Client IDs

Go to **APIs & Services** → **Credentials** → **Create Credentials** → **OAuth client ID**

#### For Web Application:
1. Application type: **Web application**
2. Name: `Your App Web Client`
3. Authorized redirect URIs: Add:
   - `http://localhost:8081/auth/google`
   - `https://your-domain.com/auth/google` (for production)
4. Click **Create**
5. **Copy the Client ID** (looks like: `123456789-abc123def456.apps.googleusercontent.com`)

#### For iOS Application:
1. Application type: **iOS**
2. Name: `Your App iOS Client`
3. Bundle ID: `com.anonymous.appname.dev` (use your actual bundle ID)
4. Click **Create**
5. **Copy the Client ID**

#### For Android Application:
1. Application type: **Android**
2. Name: `Your App Android Client`
3. Package name: `com.anonymous.appname.dev` (use your actual package name)
4. SHA-1 certificate fingerprint: Get it using:
   ```bash
   # For debug keystore
   keytool -list -v -keystore android/app/debug.keystore -alias androiddebugkey -storepass android -keypass android
   ```
   Copy the SHA-1 value (looks like: `AA:BB:CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD`)
5. Click **Create**
6. **Copy the Client ID**

### Step 5: Add Client IDs to Your Config

Edit `config/env.dev.js`:

```javascript
module.exports = {
  ENV: 'dev',
  // ... other config ...
  
  // Replace these with your actual Client IDs from Google Cloud Console
  GOOGLE_CLIENT_ID: '123456789-abc123def456.apps.googleusercontent.com',        // Web Client ID
  GOOGLE_IOS_CLIENT_ID: '123456789-xyz789ghi012.apps.googleusercontent.com',   // iOS Client ID
  GOOGLE_ANDROID_CLIENT_ID: '123456789-def456jkl345.apps.googleusercontent.com', // Android Client ID
};
```

### Step 6: Add Redirect URIs in Google Cloud Console

For each OAuth client, add these redirect URIs:

**iOS & Android:**
```
appname://auth/google
```

**Web:**
```
http://localhost:8081/auth/google
https://your-domain.com/auth/google
```

## Example Values

After setup, your `config/env.dev.js` should look like:

```javascript
module.exports = {
  ENV: 'dev',
  API_URL: 'http://localhost:3000/api',
  API_KEY: 'dev-api-key-here',
  DEBUG: true,
  LOG_LEVEL: 'debug',
  APP_NAME: 'app-name-dev',
  APP_VERSION: '1.0.0',
  IOS_BUNDLE_IDENTIFIER: 'com.anonymous.appname.dev',
  ANDROID_PACKAGE: 'com.anonymous.appname.dev',
  
  // Google OAuth - Replace with your actual Client IDs
  GOOGLE_CLIENT_ID: '123456789-abc123def456.apps.googleusercontent.com',
  GOOGLE_IOS_CLIENT_ID: '123456789-xyz789ghi012.apps.googleusercontent.com',
  GOOGLE_ANDROID_CLIENT_ID: '123456789-def456jkl345.apps.googleusercontent.com',
};
```

## Alternative: Using Environment Variables

Instead of hardcoding in config files, you can use environment variables:

Create a `.env` file in the root:
```bash
EXPO_PUBLIC_GOOGLE_CLIENT_ID=123456789-abc123def456.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=123456789-xyz789ghi012.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=123456789-def456jkl345.apps.googleusercontent.com
```

Then the config files will automatically use these values.

## Testing Without Client IDs

If you don't have Google Client IDs yet, you can:
1. Leave them as empty strings `''` - Google Sign-In button will show an error when clicked
2. Or comment out the Google Sign-In button temporarily
3. The app will still work for email/password authentication

## Important Notes

- **Never commit Client IDs to public repositories** - Use environment variables for production
- **Each environment (dev/qa/prod) should have separate Client IDs**
- **Client IDs are different for Web, iOS, and Android** - You need all three
- **Redirect URIs must match exactly** - Check your app scheme in `app.config.js` (currently `appname`)

## Quick Checklist

- [ ] Created Google Cloud Project
- [ ] Enabled Google Identity API
- [ ] Configured OAuth Consent Screen
- [ ] Created Web OAuth Client ID
- [ ] Created iOS OAuth Client ID
- [ ] Created Android OAuth Client ID (with SHA-1)
- [ ] Added redirect URIs in Google Cloud Console
- [ ] Added Client IDs to `config/env.dev.js`
- [ ] Restarted dev server: `npx expo start --clear`
- [ ] Rebuilt app: `npm run android:dev`

## Need Help?

- Google Cloud Console: https://console.cloud.google.com/
- OAuth 2.0 Documentation: https://developers.google.com/identity/protocols/oauth2
- Expo AuthSession Docs: https://docs.expo.dev/guides/authentication/#google





