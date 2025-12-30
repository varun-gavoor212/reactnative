# OTP Validation System

## Overview

A complete OTP (One-Time Password) validation system with individual input boxes and static validation.

## Features

✅ **OTP Input Component** - Individual boxes for each digit
✅ **OTP Verification Screen** - Complete validation UI
✅ **Static Validation** - Uses static code `123456` for testing
✅ **Auto-focus** - Automatically focuses next input
✅ **Paste Support** - Can paste full OTP code
✅ **Backspace Handling** - Clears and moves to previous box
✅ **Resend OTP** - Option to resend OTP code
✅ **Loading States** - Shows loading during validation
✅ **Error Handling** - Displays error messages

## Files Created

### 1. OTP Input Component
**File:** `components/otp-input.tsx`

A reusable component that renders individual input boxes for OTP digits.

**Features:**
- 6-digit OTP input (configurable)
- Individual boxes for each digit
- Auto-focus on next box
- Paste support for full OTP
- Backspace navigation
- Clear button
- Themed styling (light/dark mode)

**Props:**
```typescript
interface OTPInputProps {
  length?: number;        // Number of digits (default: 6)
  onComplete: (otp: string) => void;  // Callback when OTP is complete
  autoFocus?: boolean;    // Auto-focus first input (default: true)
}
```

### 2. OTP Verification Screen
**File:** `app/otp-verify.tsx`

Complete OTP verification screen with validation logic.

**Features:**
- Displays email address
- OTP input component
- Static validation (code: `123456`)
- Success/error alerts
- Resend OTP option
- Loading states
- Navigation to home on success

**Route:** `/otp-verify`

**Query Parameters:**
- `email` - Email address to display (optional, defaults to `user@example.com`)

### 3. Navigation Link
**File:** `app/login.tsx`

Added "Verify OTP" link on login screen for easy access.

## Usage

### Navigate to OTP Screen

```typescript
import { router } from 'expo-router';

// Navigate with email parameter
router.push({
  pathname: '/otp-verify',
  params: { email: 'user@example.com' }
});
```

### Using OTP Input Component

```typescript
import { OTPInput } from '@/components/otp-input';

function MyScreen() {
  const handleOTPComplete = (otp: string) => {
    console.log('OTP entered:', otp);
    // Validate OTP
  };

  return (
    <OTPInput
      length={6}
      onComplete={handleOTPComplete}
      autoFocus={true}
    />
  );
}
```

## Static OTP Code

**Current Static Code:** `123456`

This is defined in `app/otp-verify.tsx`:
```typescript
const STATIC_OTP = '123456';
```

To change the static OTP, update this constant.

## Validation Flow

1. User enters 6-digit OTP
2. When all 6 digits are entered, `onComplete` callback is triggered
3. OTP is validated against static code `123456`
4. On success:
   - Shows success alert
   - Navigates to home screen `/(tabs)`
5. On failure:
   - Shows error alert
   - User can try again

## Testing

### Test OTP Code
Use code: **`123456`** for successful validation

### Access OTP Screen
1. Go to Login screen (`/login`)
2. Click "Verify OTP" link at the bottom
3. Or navigate directly: `/otp-verify?email=your@email.com`

### Test Scenarios

**Valid OTP:**
- Enter: `123456`
- Result: ✅ Success alert → Navigate to home

**Invalid OTP:**
- Enter: `000000` (or any other code)
- Result: ❌ Error alert → Try again

**Resend OTP:**
- Click "Resend OTP" button
- Shows alert with static code `123456`

## Styling

The OTP input component uses:
- Themed colors (light/dark mode)
- Border color changes when digit is entered
- Responsive sizing
- Platform-specific styles (web, iOS, Android)

## Future Enhancements

To integrate with backend API:

1. **Update Validation Logic** (`app/otp-verify.tsx`):
```typescript
const handleOTPComplete = async (enteredOTP: string) => {
  setIsLoading(true);
  try {
    const response = await fetch(`${API_URL}/auth/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        otp: enteredOTP,
      }),
    });
    
    if (response.ok) {
      // Success
      router.replace('/(tabs)');
    } else {
      // Error
      Alert.alert('Invalid OTP', 'Please try again');
    }
  } catch (error) {
    Alert.alert('Error', 'Failed to verify OTP');
  } finally {
    setIsLoading(false);
  }
};
```

2. **Update Resend Logic**:
```typescript
const handleResendOTP = async () => {
  try {
    await fetch(`${API_URL}/auth/resend-otp`, {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
    Alert.alert('Success', 'OTP has been resent');
  } catch (error) {
    Alert.alert('Error', 'Failed to resend OTP');
  }
};
```

## Components Structure

```
components/
  └── otp-input.tsx          # Reusable OTP input component

app/
  ├── login.tsx               # Login screen (with OTP link)
  └── otp-verify.tsx           # OTP verification screen
```

## Summary

✅ OTP input with individual boxes
✅ Static validation (`123456`)
✅ Complete UI with error handling
✅ Easy navigation from login screen
✅ Ready for backend integration

The OTP validation system is fully functional and ready to use!





