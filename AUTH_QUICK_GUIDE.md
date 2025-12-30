# Authentication Quick Guide

## ✅ What's Already Implemented

### 1. **Logout Button** ✅
- **Location:** Home screen (`app/(tabs)/index.tsx`)
- **Visibility:** Shows when user is logged in
- **Location on screen:** Bottom of the home screen, under "Account Actions" section
- **Functionality:** 
  - Shows confirmation dialog
  - Clears authentication data
  - Redirects to login screen

### 2. **Signup/Register Screen** ✅
- **File:** `app/register.tsx`
- **Access:** 
  - Click "Sign Up" link on login screen
  - Or navigate to `/register` route
- **Features:**
  - Name, Email, Password fields
  - Password confirmation
  - Form validation
  - Auto-login after registration

### 3. **Login Screen** ✅
- **File:** `app/login.tsx`
- **Access:** Automatically shown when not authenticated
- **Features:**
  - Email/Password login
  - Link to signup screen
  - Form validation

## 📍 Where Everything is Located

### Screens
- **Login:** `app/login.tsx`
- **Register/Signup:** `app/register.tsx`
- **Home (with logout):** `app/(tabs)/index.tsx`

### Authentication Logic
- **Service:** `services/auth.service.ts` - Handles API calls and storage
- **Context:** `contexts/AuthContext.tsx` - Manages auth state
- **Types:** `types/auth.ts` - TypeScript definitions

### Storage Location
- **Storage Type:** Expo SecureStore (encrypted)
- **Token Key:** `auth_token`
- **User Key:** `auth_user`
- **Platform Storage:**
  - iOS: Keychain Services
  - Android: EncryptedSharedPreferences
  - Web: localStorage (fallback)

See `STORAGE_INFO.md` for detailed storage information.

## 🚀 How to Use

### Login
1. App opens to login screen (if not authenticated)
2. Enter email: `test@example.com`
3. Enter password: `password123`
4. Click "Sign In"
5. You're logged in!

### Signup/Register
1. On login screen, click "Sign Up" link
2. Fill in:
   - Name (optional)
   - Email
   - Password (min 6 characters)
   - Confirm Password
3. Click "Sign Up"
4. Automatically logged in!

### Logout
1. After logging in, scroll to bottom of home screen
2. Find "Account Actions" section
3. Click "🚪 Logout" button
4. Confirm logout
5. Redirected to login screen

## 📱 User Interface

### Home Screen Shows:
- Welcome message with user name
- User Information card:
  - Email
  - Name (if provided)
  - User ID
- Account Actions section:
  - Logout button (red)

### Login Screen Shows:
- Email input
- Password input
- Sign In button
- Link to Sign Up

### Register Screen Shows:
- Name input
- Email input
- Password input
- Confirm Password input
- Sign Up button
- Link to Sign In

## 🔐 Test Credentials

Use these for testing (mock mode):

| Email | Password | Name |
|-------|----------|------|
| `test@example.com` | `password123` | Test User |
| `demo@example.com` | `demo123` | Demo User |
| `admin@example.com` | `admin123` | Admin User |

## 📚 Documentation Files

- `AUTHENTICATION.md` - Complete authentication documentation
- `STORAGE_INFO.md` - Detailed storage information
- `TEST_CREDENTIALS.md` - Test account information

## 🔍 Quick Access

### To see logout button:
1. Login first
2. Go to Home tab
3. Scroll down
4. See "Account Actions" section with logout button

### To access signup:
1. Go to login screen
2. Click "Sign Up" link at bottom
3. Or navigate to `/register` route

### To check stored data:
```typescript
import { useAuth } from '@/contexts/AuthContext';

const { user, token, isAuthenticated } = useAuth();
console.log('User:', user);
console.log('Token:', token);
```





