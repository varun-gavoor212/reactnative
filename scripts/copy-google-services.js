#!/usr/bin/env node

/**
 * Script to copy google-services.json to android/app/
 * Run this after prebuild or whenever the file is missing
 */

const fs = require('fs');
const path = require('path');

const projectRoot = path.join(__dirname, '..');
const sourcePath = path.join(projectRoot, 'google-services.json');
const targetPath = path.join(projectRoot, 'android/app/google-services.json');

// Check if source exists
if (!fs.existsSync(sourcePath)) {
  console.error('❌ google-services.json not found in project root');
  console.error('   Expected location:', sourcePath);
  console.error('');
  console.error('📋 To fix this:');
  console.error('   1. Download google-services.json from Firebase Console');
  console.error('   2. Place it in the project root:', sourcePath);
  process.exit(1);
}

// Ensure android/app directory exists
const androidAppDir = path.dirname(targetPath);
if (!fs.existsSync(androidAppDir)) {
  console.log('📁 Creating android/app directory...');
  fs.mkdirSync(androidAppDir, { recursive: true });
}

// Copy the file
try {
  fs.copyFileSync(sourcePath, targetPath);
  console.log('✅ Successfully copied google-services.json to android/app/');
  console.log('   Source:', sourcePath);
  console.log('   Target:', targetPath);
} catch (error) {
  console.error('❌ Failed to copy google-services.json:', error.message);
  process.exit(1);
}



