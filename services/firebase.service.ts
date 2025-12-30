import Constants from 'expo-constants';

// Lazy load Firebase modules to avoid import errors
let firebaseModulesLoaded = false;
let initializeApp: any;
let getApps: any;
let FirebaseApp: any;
let getFirestore: any;
let Firestore: any;

// Lazy load Firebase when needed
const loadFirebaseModules = () => {
  if (firebaseModulesLoaded) return;
  
  try {
    // Use dynamic require to avoid Metro bundler issues
    const firebaseApp = eval('require')('firebase/app');
    const firebaseFirestore = eval('require')('firebase/firestore');
    
    initializeApp = firebaseApp.initializeApp;
    getApps = firebaseApp.getApps;
    FirebaseApp = firebaseApp.FirebaseApp;
    getFirestore = firebaseFirestore.getFirestore;
    Firestore = firebaseFirestore.Firestore;
    
    firebaseModulesLoaded = true;
    console.log('✅ Firebase modules loaded');
  } catch (error: any) {
    console.warn('⚠️ Firebase modules could not be loaded:', error?.message || error);
    firebaseModulesLoaded = false;
  }
};

// Firebase configuration from environment
const getFirebaseConfig = () => {
  const extra = Constants.expoConfig?.extra as any;
  
  return {
    apiKey: extra?.FIREBASE_API_KEY || process.env.EXPO_PUBLIC_FIREBASE_API_KEY || '',
    authDomain: extra?.FIREBASE_AUTH_DOMAIN || process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
    projectId: extra?.FIREBASE_PROJECT_ID || process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || '',
    storageBucket: extra?.FIREBASE_STORAGE_BUCKET || process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: extra?.FIREBASE_MESSAGING_SENDER_ID || process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
    appId: extra?.FIREBASE_APP_ID || process.env.EXPO_PUBLIC_FIREBASE_APP_ID || '',
  };
};

let app: FirebaseApp | null = null;
let db: Firestore | null = null;

// Initialize Firebase
export const initializeFirebase = (): { app: FirebaseApp; db: Firestore } => {
  if (app && db) {
    return { app, db };
  }

  const config = getFirebaseConfig();
  
  if (!config.apiKey || !config.projectId) {
    console.warn('⚠️ Firebase configuration is missing. Using mock mode for development.');
    // Return mock objects for development
    return {
      app: {} as FirebaseApp,
      db: {} as Firestore,
    };
  }

  try {
    // Try to load Firebase modules
    loadFirebaseModules();
    
    if (!firebaseModulesLoaded || !initializeApp || !getApps || !getFirestore) {
      throw new Error('Firebase modules not available');
    }
    
    if (getApps().length === 0) {
      app = initializeApp(config);
    } else {
      app = getApps()[0];
    }
    db = getFirestore(app);
    console.log('✅ Firebase initialized successfully');
    return { app, db };
  } catch (error) {
    console.error('❌ Error initializing Firebase:', error);
    console.warn('⚠️ Using mock mode - Firebase features will be disabled');
    // Return mock objects for development
    return {
      app: {} as FirebaseApp,
      db: {} as Firestore,
    };
  }
};

// Get Firestore instance
export const getFirestoreInstance = (): Firestore => {
  if (!db) {
    const { db: firestoreDb } = initializeFirebase();
    return firestoreDb;
  }
  return db;
};

// Don't initialize on import - let it be lazy loaded when needed
// This prevents Metro bundler from trying to resolve Firebase modules at bundle time

