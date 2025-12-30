import Constants from 'expo-constants';

// Type definition for environment configuration
export interface EnvConfig {
  env: string;
  apiUrl: string;
  apiKey: string;
  debug: boolean;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
}

// Get environment configuration from Expo constants
export const getEnvConfig = (): EnvConfig => {
  const extra = Constants.expoConfig?.extra as EnvConfig | undefined;
  
  if (!extra) {
    // Fallback to default dev config if extra is not available
    return {
      env: 'dev',
      apiUrl: 'http://localhost:3000/api',
      apiKey: '',
      debug: true,
      logLevel: 'debug',
    };
  }

  return {
    env: extra.env || 'dev',
    apiUrl: extra.apiUrl || 'http://localhost:3000/api',
    apiKey: extra.apiKey || '',
    debug: extra.debug ?? true,
    logLevel: extra.logLevel || 'debug',
  };
};

// Export convenience getters
export const envConfig = getEnvConfig();
export const isDev = () => envConfig.env === 'dev';
export const isQA = () => envConfig.env === 'qa';
export const isProd = () => envConfig.env === 'prod';





