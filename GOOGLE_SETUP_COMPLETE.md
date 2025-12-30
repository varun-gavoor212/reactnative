# Google Client ID Configuration - Next Steps

## ✅ What's Been Done

Your Google Client ID has been added to `config/env.dev.js`:
- **Client ID**: `505629394043-f60fek3p3ina3cmv875svcbe1ka4vskq.apps.googleusercontent.com`

## ⚠️ Important: Configure Redirect URIs

You **MUST** add redirect URIs in Google Cloud Console for this to work:

### Steps:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to **APIs & Services** → **Credentials**
3. Click on your OAuth 2.0 Client ID (`505629394043-f60fek3p3ina3cmv875svcbe1ka4vskq`)
4. Under **Authorized redirect URIs**, add:

   **For Web:**
   ```
   http://localhost:8081/auth/google
   ```

   **For Android:**
   ```
   appname://auth/google
   ```

   **For iOS:**
   ```
   appname://auth/google
   ```

5. Click **Save**

## 📱 Platform-Specific Client IDs (Recommended)

For production, you should create separate Client IDs:

### Create iOS Client ID:
1. In Google Cloud Console → Credentials → Create Credentials → OAuth client ID
2. Type: **iOS**
3. Bundle ID: `com.anonymous.appname.dev`
4. Copy the new Client ID
5. Update `config/env.dev.js`:
   ```javascript
   GOOGLE_IOS_CLIENT_ID: 'your-ios-client-id.apps.googleusercontent.com',
   ```

### Create Android Client ID:
1. In Google Cloud Console → Credentials → Create Credentials → OAuth client ID
2. Type: **Android**
3. Package name: `com.anonymous.appname.dev`
4. SHA-1: Get it with:
   ```bash
   keytool -list -v -keystore android/app/debug.keystore -alias androiddebugkey -storepass android -keypass android
   ```
   Look for "SHA1:" and copy that value
5. Copy the new Client ID
6. Update `config/env.dev.js`:
   ```javascript
   GOOGLE_ANDROID_CLIENT_ID: 'your-android-client-id.apps.googleusercontent.com',
   ```

## 🚀 Testing

After configuring redirect URIs:

1. **Restart dev server:**
   ```bash
   npx expo start --clear
   ```

2. **Rebuild app:**
   ```bash
   npm run android:dev
   ```

3. **Test Google Sign-In:**
   - Go to Login or Register screen
   - Click "Continue with Google"
   - Select your Google account
   - Grant permissions

## 🔍 Current Configuration

Your `config/env.dev.js` now has:
```javascript
GOOGLE_CLIENT_ID: '505629394043-f60fek3p3ina3cmv875svcbe1ka4vskq.apps.googleusercontent.com',
GOOGLE_IOS_CLIENT_ID: '505629394043-f60fek3p3ina3cmv875svcbe1ka4vskq.apps.googleusercontent.com',
GOOGLE_ANDROID_CLIENT_ID: '505629394043-f60fek3p3ina3cmv875svcbe1ka4vskq.apps.googleusercontent.com',
```

**Note:** Currently using the same Client ID for all platforms. For production, use separate IDs.

## ✅ Checklist

- [x] Client ID added to config
- [ ] Redirect URIs added in Google Cloud Console
- [ ] Test Google Sign-In
- [ ] (Optional) Create separate iOS Client ID
- [ ] (Optional) Create separate Android Client ID

## 🐛 Troubleshooting

**Error: "Redirect URI mismatch"**
- Make sure you added `appname://auth/google` in Google Cloud Console
- Check that your app scheme in `app.config.js` is `appname`

**Error: "Client ID not configured"**
- Restart dev server: `npx expo start --clear`
- Rebuild: `npm run android:dev`

**Google Sign-In doesn't open**
- Check redirect URIs are configured
- Verify Client ID is correct
- Check console for specific error messages





