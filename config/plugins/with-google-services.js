const fs = require('fs');
const path = require('path');

/**
 * Expo Config Plugin to copy google-services.json during prebuild
 * This ensures the file persists even after `expo prebuild --clean`
 */
const withGoogleServices = (config) => {
  return {
    ...config,
    hooks: {
      ...config.hooks,
      postPublish: [
        ...(config.hooks?.postPublish || []),
        async (context) => {
          // Copy google-services.json after prebuild
          copyGoogleServices();
        },
      ],
    },
  };
};

/**
 * Copy google-services.json from root to android/app/
 */
function copyGoogleServices() {
  const sourcePath = path.join(__dirname, '../../google-services.json');
  const targetPath = path.join(__dirname, '../../android/app/google-services.json');

  // Check if source exists
  if (!fs.existsSync(sourcePath)) {
    console.warn('⚠️ google-services.json not found in root directory');
    console.warn('   Please place google-services.json in the project root');
    return;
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
    console.log('✅ Copied google-services.json to android/app/');
  } catch (error) {
    console.error('❌ Failed to copy google-services.json:', error.message);
  }
}

// Also export a function that can be called directly
module.exports = withGoogleServices;
module.exports.copyGoogleServices = copyGoogleServices;



