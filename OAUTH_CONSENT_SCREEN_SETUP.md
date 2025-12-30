# Fix: OAuth 2.0 Comply with Google Policy

## The Problem
You're seeing: "OAuth 2.0 comply with google policy"

This means your **OAuth Consent Screen** is not properly configured in Google Cloud Console.

## Solution: Configure OAuth Consent Screen

### Step 1: Go to OAuth Consent Screen

1. Go to: https://console.cloud.google.com/apis/credentials/consent
2. Or navigate: **APIs & Services** → **OAuth consent screen**

### Step 2: Configure Consent Screen

#### For Testing (External Users):

1. **User Type**: Select **External** (for testing with any Google account)
   - Click **CREATE**

2. **App Information**:
   - **App name**: `Your App Name` (e.g., "App Name Dev")
   - **User support email**: Your email address
   - **App logo**: (Optional) Upload a logo
   - **App domain**: (Optional) Leave blank for now
   - **Application home page**: (Optional) Leave blank or add your website
   - **Privacy policy link**: (Optional) Leave blank for testing
   - **Terms of service link**: (Optional) Leave blank for testing
   - **Authorized domains**: (Optional) Leave blank for testing
   - **Developer contact information**: Your email address
   
   Click **SAVE AND CONTINUE**

3. **Scopes**:
   - Click **ADD OR REMOVE SCOPES**
   - Select these scopes:
     - ✅ `.../auth/userinfo.email` (See your primary Google Account email address)
     - ✅ `.../auth/userinfo.profile` (See your personal info, including any personal info you've made publicly available)
     - ✅ `openid` (Associate you with your personal info on Google)
   - Click **UPDATE**
   - Click **SAVE AND CONTINUE**

4. **Test users** (if External):
   - Click **ADD USERS**
   - Add your Google account email address
   - Click **ADD**
   - Click **SAVE AND CONTINUE**

5. **Summary**:
   - Review your settings
   - Click **BACK TO DASHBOARD**

### Step 3: Publish Status

**For Testing:**
- Your app will be in **Testing** mode
- Only test users can sign in
- This is fine for development

**For Production:**
- After testing, you can submit for verification
- This allows any user to sign in

## Important Notes

### Testing Mode (Current Setup):
- ✅ Only test users can sign in
- ✅ No verification needed
- ✅ Perfect for development

### Production Mode (Later):
- Requires Google verification
- Takes 1-2 weeks for review
- Required for public apps

## Quick Checklist

- [ ] OAuth consent screen created
- [ ] App name filled in
- [ ] User support email added
- [ ] Scopes added: `email`, `profile`, `openid`
- [ ] Test users added (your email)
- [ ] Saved all settings

## After Configuration

1. **Wait 5-10 minutes** for changes to propagate
2. **Restart your app**:
   ```bash
   npx expo start --clear
   npm run android:dev
   ```
3. **Test Google Sign-In** again

## Common Issues

**"App is not verified"**
- This is normal in Testing mode
- Click "Advanced" → "Go to [Your App] (unsafe)"
- This is safe for development

**"Access blocked: This app's request is invalid"**
- Check that scopes are added correctly
- Make sure test users are added
- Wait a few minutes after changes

**"Redirect URI mismatch"**
- Make sure you created a **Web** OAuth client
- Added redirect URI: `appname://auth/google`

## Next Steps

1. ✅ Configure OAuth consent screen (above)
2. ✅ Create Web OAuth client (from previous step)
3. ✅ Add redirect URI: `appname://auth/google`
4. ✅ Update `GOOGLE_CLIENT_ID` in config
5. ✅ Test Google Sign-In

After completing these steps, Google Sign-In should work!





