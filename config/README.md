# Environment Configuration

This directory contains environment-specific configuration files for the application.

## Available Environments

- **dev** (`env.dev.js`) - Development environment
- **qa** (`env.qa.js`) - QA/Staging environment  
- **prod** (`env.prod.js`) - Production environment

## Usage

### Running with a specific environment

```bash
# Development (default)
npm run start:dev
npm run android:dev
npm run ios:dev
npm run web:dev

# QA
npm run start:qa
npm run android:qa
npm run ios:qa
npm run web:qa

# Production
npm run start:prod
npm run android:prod
npm run ios:prod
npm run web:prod
```

### Building for a specific environment

```bash
# Android builds (creates APK/AAB)
npm run build:android:dev    # Development build
npm run build:android:qa     # QA build
npm run build:android:prod   # Production build

# iOS builds (creates IPA)
npm run build:ios:dev        # Development build
npm run build:ios:qa         # QA build
npm run build:ios:prod       # Production build

# Web builds (creates static export)
npm run build:web:dev        # Development build
npm run build:web:qa         # QA build
npm run build:web:prod       # Production build
```

### Accessing environment variables in code

Import the environment configuration:

```typescript
import { envConfig, isDev, isQA, isProd } from '@/config/env';

// Access configuration values
const apiUrl = envConfig.apiUrl;
const apiKey = envConfig.apiKey;
const debug = envConfig.debug;

// Check current environment
if (isDev()) {
  // Development-specific code
}

if (isQA()) {
  // QA-specific code
}

if (isProd()) {
  // Production-specific code
}
```

## Configuration Files

Each environment file (`env.{env}.js`) exports an object with the following properties:

- `ENV` - Environment name (dev, qa, prod)
- `API_URL` - Base API URL
- `API_KEY` - API key for the environment
- `DEBUG` - Debug mode flag
- `LOG_LEVEL` - Logging level (debug, info, warn, error)
- `APP_NAME` - Application name
- `APP_VERSION` - Application version
- `IOS_BUNDLE_IDENTIFIER` - iOS bundle identifier
- `ANDROID_PACKAGE` - Android package name

## Customization

Edit the respective `env.{env}.js` file to customize values for each environment. Make sure to update sensitive values (like API keys) before deploying.

