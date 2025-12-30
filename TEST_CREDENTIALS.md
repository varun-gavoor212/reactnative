# Test Credentials for Development

## Mock Authentication Mode

When running in **development mode** (`dev` environment), the app uses **mock authentication** that doesn't require a backend API. This allows you to test the authentication flow immediately.

## Test Accounts

You can use any of these test accounts to login:

### Account 1
- **Email:** `test@example.com`
- **Password:** `password123`
- **Name:** Test User

### Account 2
- **Email:** `demo@example.com`
- **Password:** `demo123`
- **Name:** Demo User

### Account 3
- **Email:** `admin@example.com`
- **Password:** `admin123`
- **Name:** Admin User

## How to Login

1. **Start the app** (if not already running):
   ```bash
   npm run start:dev
   ```

2. **Navigate to Login Screen**:
   - The app will automatically show the login screen if you're not authenticated
   - Or manually navigate to `/login`

3. **Enter Test Credentials**:
   - Use any of the test emails and passwords above
   - Example: `test@example.com` / `password123`

4. **Click "Sign In"**

5. **You'll be redirected** to the main app with the user logged in!

## Register New Account

You can also register a new account:

1. Click "Sign Up" on the login screen
2. Fill in the registration form:
   - Name: Any name
   - Email: Any email (e.g., `newuser@example.com`)
   - Password: At least 6 characters
   - Confirm Password: Same as password
3. Click "Sign Up"
4. You'll be automatically logged in!

## Switching to Real API

To use a real backend API instead of mock authentication:

1. **Update API URL** in `config/env.dev.js`:
   ```javascript
   API_URL: 'https://your-real-api.com/api',
   ```

2. **Disable Mock Mode** by setting `DEBUG: false` or changing the environment to `qa` or `prod`

3. **Ensure your backend API** implements the endpoints:
   - `POST /auth/register`
   - `POST /auth/login`
   - `POST /auth/logout` (optional)

See `AUTHENTICATION.md` for API endpoint specifications.

## Notes

- Mock authentication only works in `dev` environment with `DEBUG: true`
- All registered/logged-in users are stored locally (not on a server)
- Tokens are mock tokens and won't work with a real API
- To test with a real backend, update the API URL and disable mock mode





