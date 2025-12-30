#!/usr/bin/env node

/**
 * Post-prebuild script to copy google-services.json
 * This runs after expo prebuild completes
 */

const fs = require('fs');
const path = require('path');

const projectRoot = path.join(__dirname, '..');
const sourcePath = path.join(projectRoot, 'google-services.json');
const targetPath = path.join(projectRoot, 'android/app/google-services.json');

// Check if source exists
if (!fs.existsSync(sourcePath)) {
  console.warn('⚠️ google-services.json not found in project root');
  console.warn('   Skipping copy. Please place google-services.json in project root.');
  process.exit(0); // Don't fail, just warn
}

// Check if android/app directory exists (it should after prebuild)
const androidAppDir = path.dirname(targetPath);
if (!fs.existsSync(androidAppDir)) {
  console.warn('⚠️ android/app directory does not exist yet');
  console.warn('   This script should run after prebuild');
  process.exit(0); // Don't fail, just warn
}

// Copy the file
try {
  fs.copyFileSync(sourcePath, targetPath);
  console.log('✅ Copied google-services.json to android/app/');
} catch (error) {
  console.error('❌ Failed to copy google-services.json:', error.message);
  process.exit(1);
}



