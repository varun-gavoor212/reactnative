// Firebase loader - prevents Metro bundler from statically analyzing Firebase imports
// This file uses eval to prevent Metro from trying to resolve Firebase at bundle time

export const loadFirebaseApp = () => {
  try {
    // Use eval to prevent static analysis
    return eval('require')('firebase/app');
  } catch (error) {
    console.warn('⚠️ Firebase app module not available');
    return null;
  }
};

export const loadFirebaseFirestore = () => {
  try {
    // Use eval to prevent static analysis
    return eval('require')('firebase/firestore');
  } catch (error) {
    console.warn('⚠️ Firebase firestore module not available');
    return null;
  }
};





