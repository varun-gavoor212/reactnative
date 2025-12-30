# Google OAuth Redirect URI Setup

## ✅ Your Android Client Configuration

Based on what you're seeing in Google Cloud Console:

- **Client ID**: `505629394043-f60fek3p3ina3cmv875svcbe1ka4vskq.apps.googleusercontent.com`
- **Package Name**: `com.anonymous.appname.dev` ✅ (matches your config)
- **SHA-1**: `5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25` ✅

## 🔴 IMPORTANT: Add Redirect URI

You need to add a redirect URI for this Android client. However, Google Cloud Console doesn't show a field for "Authorized redirect URIs" for Android clients because Android uses a **custom URI scheme**.

### For Android:

The redirect URI is automatically handled by the package name, but you need to ensure your app's **scheme** matches. Your app scheme is `appname` (from `app.config.js`).

The redirect URI will be: `appname://auth/google`

**Note:** Google doesn't require you to manually add this for Android - it's handled automatically based on your package name and the OAuth flow.

### For Web Client (if you created one):

If you also created a **Web** OAuth client, you need to add these redirect URIs:

1. Go to your **Web** OAuth client in Google Cloud Console
2. Under **Authorized redirect URIs**, add:
   ```
   http://localhost:8081/auth/google
   ```
3. Click **Save**

## 📝 Current Status

Your Android client is configured correctly:
- ✅ Package name matches: `com.anonymous.appname.dev`
- ✅ SHA-1 fingerprint is set
- ✅ Client ID is in your config file

## 🚀 Next Steps

1. **If you haven't created a Web client yet:**
   - Create one in Google Cloud Console
   - Add redirect URI: `http://localhost:8081/auth/google`
   - Copy the Web Client ID and update `GOOGLE_CLIENT_ID` in `config/env.dev.js`

2. **Restart your dev server:**
   ```bash
   npx expo start --clear
   ```

3. **Rebuild the app:**
   ```bash
   npm run android:dev
   ```

4. **Test Google Sign-In:**
   - The Android client will use: `appname://auth/google` automatically
   - The Web client (if created) will use: `http://localhost:8081/auth/google`

## 🔍 Verify Your Setup

Your `config/env.dev.js` should have:
```javascript
GOOGLE_CLIENT_ID: '505629394043-f60fek3p3ina3cmv875svcbe1ka4vskq.apps.googleusercontent.com',
GOOGLE_ANDROID_CLIENT_ID: '505629394043-f60fek3p3ina3cmv875svcbe1ka4vskq.apps.googleusercontent.com',
```

## ⚠️ Important Notes

- **Android clients** don't need manual redirect URI configuration - it's handled automatically
- **Web clients** require explicit redirect URIs
- **iOS clients** (if you create one) also need redirect URIs: `appname://auth/google`
- Changes may take 5 minutes to a few hours to take effect

## ✅ You're All Set!

Your Android client is properly configured. Just restart your dev server and rebuild to test Google Sign-In!





