import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as SecureStore from 'expo-secure-store';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Lazy load expo-localization to handle cases where native module isn't available
let Localization: any = null;
try {
  Localization = require('expo-localization');
} catch (error) {
  console.warn('⚠️ expo-localization not available:', error);
  // Fallback mock
  Localization = {
    getLocales: () => [{ languageCode: 'en' }],
  };
}

export type SupportedLanguage = 'en' | 'hi';

interface LocaleContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => Promise<void>;
  t: (key: string, options?: any) => string;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = 'app_language';

// Translation resources
const resources = {
  en: {
    translation: {
      // Common
      welcome: 'Welcome',
      home: 'Home',
      chat: 'Chat',
      profile: 'Profile',
      logout: 'Logout',
      login: 'Login',
      register: 'Register',
      email: 'Email',
      password: 'Password',
      name: 'Name',
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      settings: 'Settings',
      theme: 'Theme',
      language: 'Language',
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode',
      auto: 'Auto',
      english: 'English',
      hindi: 'Hindi',
      accountInformation: 'Account Information',
      actions: 'Actions',
      userID: 'User ID',
      notSet: 'Not set',
      // Chat
      noMessages: 'No messages yet',
      startConversation: 'Start the conversation by sending a message!',
      typeMessage: 'Type a message...',
      send: 'Send',
      loadingMessages: 'Loading messages...',
      messages: 'messages',
      message: 'message',
      // OTP
      verifyOTP: 'Verify OTP',
      enterCode: 'Enter the 6-digit code sent to',
      resendOTP: 'Resend OTP',
      resendIn: 'Resend in',
      didntReceive: "Didn't receive the code?",
      verifying: 'Verifying...',
      // Profile
      manageAccount: 'Manage your account',
      logoutConfirm: 'Are you sure you want to logout?',
      logoutFailed: 'Failed to logout. Please try again.',
      error: 'Error',
      // Home
      homeDashboard: 'Your home dashboard',
      quickActions: 'Quick Actions',
      startConversationAction: 'Start a conversation',
    },
  },
  hi: {
    translation: {
      // Common
      welcome: 'स्वागत है',
      home: 'होम',
      chat: 'चैट',
      profile: 'प्रोफ़ाइल',
      logout: 'लॉगआउट',
      login: 'लॉगिन',
      register: 'रजिस्टर',
      email: 'ईमेल',
      password: 'पासवर्ड',
      name: 'नाम',
      cancel: 'रद्द करें',
      save: 'सहेजें',
      delete: 'हटाएं',
      edit: 'संपादित करें',
      settings: 'सेटिंग्स',
      theme: 'थीम',
      language: 'भाषा',
      darkMode: 'डार्क मोड',
      lightMode: 'लाइट मोड',
      auto: 'ऑटो',
      english: 'अंग्रेजी',
      hindi: 'हिंदी',
      accountInformation: 'खाता जानकारी',
      actions: 'कार्रवाई',
      userID: 'उपयोगकर्ता आईडी',
      notSet: 'सेट नहीं',
      // Chat
      noMessages: 'अभी तक कोई संदेश नहीं',
      startConversation: 'एक संदेश भेजकर बातचीत शुरू करें!',
      typeMessage: 'एक संदेश टाइप करें...',
      send: 'भेजें',
      loadingMessages: 'संदेश लोड हो रहे हैं...',
      messages: 'संदेश',
      message: 'संदेश',
      // OTP
      verifyOTP: 'OTP सत्यापित करें',
      enterCode: '6 अंकों का कोड दर्ज करें जो भेजा गया है',
      resendOTP: 'OTP पुनः भेजें',
      resendIn: 'पुनः भेजें',
      didntReceive: 'कोड नहीं मिला?',
      verifying: 'सत्यापित किया जा रहा है...',
      // Profile
      manageAccount: 'अपने खाते का प्रबंधन करें',
      logoutConfirm: 'क्या आप वाकई लॉगआउट करना चाहते हैं?',
      logoutFailed: 'लॉगआउट करने में विफल। कृपया पुनः प्रयास करें।',
      error: 'त्रुटि',
      // Home
      homeDashboard: 'आपका होम डैशबोर्ड',
      quickActions: 'त्वरित कार्रवाई',
      startConversationAction: 'बातचीत शुरू करें',
    },
  },
};

// Initialize i18n
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // Default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<SupportedLanguage>('en');

  // Load saved language preference
  useEffect(() => {
    loadLanguagePreference();
  }, []);

  const loadLanguagePreference = async () => {
    try {
      const savedLang = await SecureStore.getItemAsync(LANGUAGE_STORAGE_KEY);
      if (savedLang === 'en' || savedLang === 'hi') {
        setLanguageState(savedLang);
        i18n.changeLanguage(savedLang);
      } else {
        // Try to detect system language
        try {
          const locales = Localization?.getLocales?.() || [];
          const systemLang = locales[0]?.languageCode;
          if (systemLang === 'hi') {
            setLanguageState('hi');
            i18n.changeLanguage('hi');
          }
        } catch (error) {
          // Fallback to English if detection fails
          console.warn('Failed to detect system language:', error);
        }
      }
    } catch (error) {
      console.warn('Failed to load language preference:', error);
    }
  };

  const setLanguage = useCallback(async (lang: SupportedLanguage) => {
    try {
      await SecureStore.setItemAsync(LANGUAGE_STORAGE_KEY, lang);
      setLanguageState(lang);
      i18n.changeLanguage(lang);
    } catch (error) {
      console.error('Failed to save language preference:', error);
    }
  }, []);

  return (
    <LocaleContext.Provider
      value={{
        language,
        setLanguage,
        t: (key: string, options?: any) => i18n.t(key, options),
      }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}

