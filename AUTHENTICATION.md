# Authentication System Documentation

## Overview

This application includes a complete user registration and login flow with secure token storage and protected routes.

## Features

- ✅ User Registration
- ✅ User Login
- ✅ Secure Token Storage (using Expo SecureStore)
- ✅ Protected Routes
- ✅ Automatic Authentication Check
- ✅ Logout Functionality
- ✅ Token Refresh Support

## Architecture

### Components

1. **AuthContext** (`contexts/AuthContext.tsx`)
   - Manages authentication state
   - Provides `login`, `register`, `logout` functions
   - Handles authentication status checking

2. **AuthService** (`services/auth.service.ts`)
   - Handles API calls for authentication
   - Manages secure token storage
   - Provides token refresh functionality

3. **Login Screen** (`app/login.tsx`)
   - User login interface
   - Email/password validation
   - Navigation to registration

4. **Register Screen** (`app/register.tsx`)
   - User registration interface
   - Form validation
   - Password confirmation

## API Endpoints

The authentication service expects the following API endpoints:

### Register
```
POST /auth/register
Content-Type: application/json
X-API-Key: {your-api-key}

Body:
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe" // optional
}

Response:
{
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "name": "John Doe"
  },
  "token": "jwt-token",
  "refreshToken": "refresh-token" // optional
}
```

### Login
```
POST /auth/login
Content-Type: application/json
X-API-Key: {your-api-key}

Body:
{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "name": "John Doe"
  },
  "token": "jwt-token",
  "refreshToken": "refresh-token" // optional
}
```

### Logout
```
POST /auth/logout
Authorization: Bearer {token}
X-API-Key: {your-api-key}
```

### Refresh Token (Optional)
```
POST /auth/refresh
Content-Type: application/json
X-API-Key: {your-api-key}

Body:
{
  "refreshToken": "refresh-token"
}

Response:
{
  "token": "new-jwt-token"
}
```

## Usage

### Using Auth Context

```typescript
import { useAuth } from '@/contexts/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();

  // Check if user is authenticated
  if (isAuthenticated) {
    return <Text>Welcome, {user?.email}</Text>;
  }

  // Login
  const handleLogin = async () => {
    try {
      await login({ email: 'user@example.com', password: 'password' });
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  // Logout
  const handleLogout = async () => {
    await logout();
  };

  return <Button onPress={handleLogin}>Login</Button>;
}
```

### Protected Routes

Routes are automatically protected by the `RootLayoutNav` component. Unauthenticated users are redirected to `/login`, and authenticated users accessing login/register are redirected to `/(tabs)`.

### Accessing User Data

```typescript
import { useAuth } from '@/contexts/AuthContext';

function ProfileScreen() {
  const { user } = useAuth();

  return (
    <View>
      <Text>Email: {user?.email}</Text>
      <Text>Name: {user?.name}</Text>
    </View>
  );
}
```

## Configuration

### API Configuration

Update your environment configuration files (`config/env.{env}.js`) to set the API URL:

```javascript
module.exports = {
  ENV: 'dev',
  API_URL: 'https://your-api.com/api',
  API_KEY: 'your-api-key',
  // ... other config
};
```

### Token Storage

Tokens are stored securely using `expo-secure-store`:
- Tokens are encrypted and stored in the device's secure storage
- Automatically cleared on logout
- Persists across app restarts

## Flow Diagram

```
App Start
  ↓
Check Stored Token
  ↓
┌─────────────┐
│ Authenticated? │
└─────────────┘
  ↓ Yes          ↓ No
Main App      Login Screen
  ↓              ↓
User Actions   Register/Login
  ↓              ↓
Logout      Store Token
  ↓              ↓
Login Screen  Main App
```

## Security Considerations

1. **Token Storage**: Uses Expo SecureStore for encrypted storage
2. **API Keys**: Stored in environment configuration (not in code)
3. **Password Validation**: Minimum 6 characters required
4. **HTTPS**: Ensure API endpoints use HTTPS in production
5. **Token Expiration**: Implement token refresh for better security

## Testing

### Manual Testing

1. **Registration Flow**:
   - Navigate to `/register`
   - Fill in registration form
   - Submit and verify redirect to main app

2. **Login Flow**:
   - Navigate to `/login`
   - Enter credentials
   - Submit and verify redirect to main app

3. **Logout Flow**:
   - Click logout button
   - Verify redirect to login screen
   - Verify token is cleared

4. **Protected Routes**:
   - Close and reopen app (should stay logged in)
   - Try accessing protected routes without login
   - Verify redirect to login

## Troubleshooting

### Token Not Persisting
- Check SecureStore permissions
- Verify expo-secure-store is installed
- Check device storage availability

### API Errors
- Verify API URL in environment config
- Check network connectivity
- Verify API endpoint responses match expected format

### Navigation Issues
- Ensure routes are properly defined in `app/_layout.tsx`
- Check Expo Router configuration

## Future Enhancements

- [ ] Social login (Google, Apple, Facebook)
- [ ] Biometric authentication
- [ ] Two-factor authentication
- [ ] Password reset flow
- [ ] Email verification
- [ ] Remember me functionality
- [ ] Session timeout handling





