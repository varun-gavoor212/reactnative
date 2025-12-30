# Authentication Data Storage

## Where Authentication Data is Stored

### Storage Location

Authentication data (tokens and user information) is stored securely on the device using **Expo SecureStore**.

### Storage Details

#### 1. **Token Storage**
- **Key:** `auth_token`
- **Location:** Device's secure keychain/keystore
- **Storage Type:** Encrypted secure storage
- **Platform:**
  - **iOS:** Keychain Services
  - **Android:** EncryptedSharedPreferences (via Android Keystore)
  - **Web:** localStorage (fallback, less secure)

#### 2. **User Data Storage**
- **Key:** `auth_user`
- **Location:** Device's secure keychain/keystore
- **Storage Type:** Encrypted JSON string
- **Content:** User object with `id`, `email`, `name`, etc.

### Code Reference

The storage is managed in `services/auth.service.ts`:

```typescript
const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

// Stored using Expo SecureStore
await SecureStore.setItemAsync(TOKEN_KEY, authData.token);
await SecureStore.setItemAsync(USER_KEY, JSON.stringify(authData.user));
```

### Security Features

1. **Encryption:** Data is encrypted at rest
2. **Platform Security:** Uses native secure storage APIs
3. **No Plain Text:** Tokens are never stored in plain text
4. **Automatic Cleanup:** Data is cleared on logout

### Accessing Stored Data

#### Programmatically

```typescript
import { authService } from '@/services/auth.service';

// Get token
const token = await authService.getToken();

// Get user data
const user = await authService.getUser();

// Check if authenticated
const isAuth = await authService.isAuthenticated();
```

#### Via Auth Context

```typescript
import { useAuth } from '@/contexts/AuthContext';

function MyComponent() {
  const { user, token, isAuthenticated } = useAuth();
  // Access user data directly
}
```

### Data Persistence

- ✅ **Persists across app restarts** - Data remains until logout
- ✅ **Survives app updates** - Stored in system keychain
- ✅ **Device-specific** - Each device has its own storage
- ❌ **Not synced** - Data is local to each device
- ❌ **Cleared on uninstall** - Removing the app clears all data

### Clearing Stored Data

#### Automatic
- When user clicks "Logout" button
- When logout API call succeeds (if using real API)

#### Manual
```typescript
import { authService } from '@/services/auth.service';

// Clear all auth data
await authService.logout();
```

### Storage Size Limits

- **iOS Keychain:** ~255 bytes per item (tokens are usually < 500 chars)
- **Android Keystore:** No practical limit for typical tokens
- **Web localStorage:** ~5-10MB total (not applicable for mobile)

### Debugging Storage

To check what's stored:

```typescript
import * as SecureStore from 'expo-secure-store';

// Check token
const token = await SecureStore.getItemAsync('auth_token');
console.log('Stored token:', token);

// Check user
const userStr = await SecureStore.getItemAsync('auth_user');
console.log('Stored user:', userStr ? JSON.parse(userStr) : null);
```

### Important Notes

1. **Never log tokens** in production - They're sensitive credentials
2. **Tokens expire** - Implement refresh logic for production
3. **Secure storage only** - Never use AsyncStorage for tokens
4. **Backup consideration** - Tokens are device-specific, not backed up

### File Locations (For Reference)

- **Service:** `services/auth.service.ts`
- **Context:** `contexts/AuthContext.tsx`
- **Types:** `types/auth.ts`

### Testing Storage

To test storage persistence:

1. Login with test credentials
2. Close the app completely
3. Reopen the app
4. You should still be logged in (data persisted)

To test clearing:

1. Login
2. Click "Logout" button
3. Check that you're redirected to login screen
4. Data is cleared from secure storage





