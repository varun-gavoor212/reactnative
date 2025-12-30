# Firebase Chat Setup Guide

## Overview

A complete chat interface with Firebase backend, keyboard management, and real-time messaging.

## Features Implemented

✅ **Firebase Integration** - Real-time database using Firestore  
✅ **Chat Interface** - Message bubbles for sent/received messages  
✅ **Keyboard Management** - KeyboardAvoidingView for smooth keyboard handling  
✅ **Real-time Updates** - Messages sync instantly across devices  
✅ **Message Bubbles** - Different styles for sent (blue) and received (gray) messages  
✅ **Auto-scroll** - Automatically scrolls to latest message  
✅ **User Identification** - Shows sender name and timestamp  

## Setup Instructions

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **Add Project** or select existing project
3. Follow the setup wizard
4. Enable **Firestore Database**:
   - Go to **Firestore Database**
   - Click **Create Database**
   - Start in **test mode** (for development)
   - Choose a location

### 2. Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll to **Your apps** section
3. Click **Web** icon (`</>`) to add a web app
4. Register your app (name it, e.g., "Chat App")
5. Copy the configuration object

You'll get something like:
```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

### 3. Configure Firestore Security Rules

Go to **Firestore Database** → **Rules** and update:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /messages/{document=**} {
      allow read, write: if request.auth != null;
      // For development/testing, you can use:
      // allow read, write: if true;
    }
  }
}
```

**Note:** For production, use proper authentication rules!

### 4. Update Environment Configuration

Edit `config/env.dev.js`:

```javascript
module.exports = {
  // ... other config
  FIREBASE_API_KEY: 'YOUR_API_KEY',
  FIREBASE_AUTH_DOMAIN: 'YOUR_PROJECT_ID.firebaseapp.com',
  FIREBASE_PROJECT_ID: 'YOUR_PROJECT_ID',
  FIREBASE_STORAGE_BUCKET: 'YOUR_PROJECT_ID.appspot.com',
  FIREBASE_MESSAGING_SENDER_ID: 'YOUR_MESSAGING_SENDER_ID',
  FIREBASE_APP_ID: 'YOUR_APP_ID',
};
```

Or use environment variables:
```bash
EXPO_PUBLIC_FIREBASE_API_KEY=your-api-key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
EXPO_PUBLIC_FIREBASE_APP_ID=your-app-id
```

## Files Created

### 1. Firebase Service (`services/firebase.service.ts`)
- Initializes Firebase app
- Provides Firestore instance
- Handles configuration

### 2. Chat Service (`services/chat.service.ts`)
- `sendMessage()` - Send a message
- `subscribeToMessages()` - Real-time message updates
- `unsubscribeFromMessages()` - Clean up subscriptions

### 3. Message Bubble Component (`components/chat-message-bubble.tsx`)
- Displays sent messages (blue, right-aligned)
- Displays received messages (gray, left-aligned)
- Shows user name, message text, and timestamp

### 4. Chat Screen (`app/(tabs)/chat.tsx`)
- Full chat interface
- Keyboard management with KeyboardAvoidingView
- Auto-scroll to latest message
- Input field with send button
- Loading states

## Keyboard Management

The chat screen uses `KeyboardAvoidingView` to handle keyboard:

```typescript
<KeyboardAvoidingView
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
```

**Features:**
- ✅ Automatically adjusts when keyboard appears
- ✅ Platform-specific behavior (iOS padding, Android height)
- ✅ Input stays visible above keyboard
- ✅ Smooth animations

## Message Structure

Messages stored in Firestore:
```typescript
{
  text: string;
  userId: string;
  userName: string;
  userEmail: string;
  timestamp: Timestamp;
}
```

## Usage

### Send a Message
```typescript
await chatService.sendMessage('Hello!', user);
```

### Subscribe to Messages
```typescript
const unsubscribe = chatService.subscribeToMessages(
  currentUserId,
  (messages) => {
    setMessages(messages);
  }
);

// Cleanup
unsubscribe();
```

## Testing

1. **Without Firebase** (Mock Mode):
   - App will work but show warnings
   - Messages won't persist
   - Good for UI testing

2. **With Firebase**:
   - Configure Firebase credentials
   - Messages sync in real-time
   - Multiple users can chat

## Troubleshooting

**Error: "Firebase configuration is missing"**
- Add Firebase config to `config/env.dev.js`
- Or set environment variables

**Error: "Permission denied"**
- Check Firestore security rules
- For testing, use: `allow read, write: if true;`

**Messages not appearing:**
- Check Firebase console → Firestore → messages collection
- Verify security rules allow read/write
- Check network connection

**Keyboard covers input:**
- KeyboardAvoidingView should handle this
- Adjust `keyboardVerticalOffset` if needed

## Next Steps

1. ✅ Configure Firebase project
2. ✅ Add Firebase credentials to config
3. ✅ Set up Firestore security rules
4. ✅ Test sending/receiving messages
5. ✅ Test with multiple users/devices

## Production Considerations

- Use proper Firestore security rules with authentication
- Implement message pagination for large chats
- Add message deletion/editing
- Add typing indicators
- Add read receipts
- Implement user presence (online/offline)
- Add file/image sharing

The chat system is ready to use! Configure Firebase and start chatting! 🚀





