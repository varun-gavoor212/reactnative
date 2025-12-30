#!/usr/bin/env node

/**
 * Extract Firebase configuration from google-services.json
 * This script reads android/app/google-services.json and generates .env file
 */

const fs = require('fs');
const path = require('path');

const googleServicesPath = path.join(__dirname, '../android/app/google-services.json');
const envPath = path.join(__dirname, '../.env');

try {
  // Read google-services.json
  if (!fs.existsSync(googleServicesPath)) {
    console.error('❌ google-services.json not found at:', googleServicesPath);
    console.log('💡 Please add google-services.json to android/app/ directory');
    process.exit(1);
  }

  const googleServices = JSON.parse(fs.readFileSync(googleServicesPath, 'utf8'));
  
  // Extract Firebase config
  const projectInfo = googleServices.project_info || {};
  const client = googleServices.client?.[0] || {};
  const apiKey = client.api_key?.[0]?.current_key || '';
  const clientInfo = client.client_info || {};
  const mobilesdkAppId = client.client_info?.mobilesdk_app_id || '';
  
  // Extract project ID
  const projectId = projectInfo.project_id || projectInfo.project_number || '';
  
  // Extract other values
  const storageBucket = projectInfo.storage_bucket || `${projectId}.appspot.com`;
  const authDomain = projectInfo.firebase_url || `${projectId}.firebaseapp.com`;
  
  // Read existing .env if it exists
  let envContent = '';
  if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, 'utf8');
  } else {
    // Use template
    envContent = `# Firebase Configuration
# Auto-generated from google-services.json
# Generated on: ${new Date().toISOString()}

# Firebase API Key
EXPO_PUBLIC_FIREBASE_API_KEY=

# Firebase Auth Domain
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=

# Firebase Project ID
EXPO_PUBLIC_FIREBASE_PROJECT_ID=

# Firebase Storage Bucket
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=

# Firebase Messaging Sender ID
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=

# Firebase App ID
EXPO_PUBLIC_FIREBASE_APP_ID=

# Google OAuth Configuration (Optional)
EXPO_PUBLIC_GOOGLE_CLIENT_ID=
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=

# Environment
EXPO_PUBLIC_ENV=dev
`;
  }

  // Update .env with extracted values
  const updates = {
    'EXPO_PUBLIC_FIREBASE_API_KEY': apiKey,
    'EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN': authDomain,
    'EXPO_PUBLIC_FIREBASE_PROJECT_ID': projectId,
    'EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET': storageBucket,
    'EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID': projectId, // Usually same as project number
    'EXPO_PUBLIC_FIREBASE_APP_ID': mobilesdkAppId,
  };

  // Update each value in .env
  let updatedContent = envContent;
  Object.entries(updates).forEach(([key, value]) => {
    if (value) {
      // Replace existing value or add if not exists
      const regex = new RegExp(`^${key}=.*$`, 'm');
      if (regex.test(updatedContent)) {
        updatedContent = updatedContent.replace(regex, `${key}=${value}`);
      } else {
        // Add at the end if not found
        updatedContent += `\n${key}=${value}`;
      }
    }
  });

  // Write updated .env
  fs.writeFileSync(envPath, updatedContent, 'utf8');

  console.log('✅ Successfully extracted Firebase config from google-services.json');
  console.log('📝 Updated .env file with:');
  console.log(`   Project ID: ${projectId}`);
  console.log(`   API Key: ${apiKey ? apiKey.substring(0, 20) + '...' : 'Not found'}`);
  console.log(`   App ID: ${mobilesdkAppId || 'Not found'}`);
  console.log(`\n💡 Review and update .env file if needed`);
  
} catch (error) {
  console.error('❌ Error extracting Firebase config:', error.message);
  console.error('Stack:', error.stack);
  process.exit(1);
}



