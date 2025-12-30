import React from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, Alert, Switch, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTheme } from '@/contexts/ThemeContext';
import { useLocale } from '@/contexts/LocaleContext';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';

export default function ProfileScreen() {
  const { theme, themeMode, setThemeMode, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLocale();
  const colors = Colors[theme];
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      t('logout'),
      t('logoutConfirm', { defaultValue: 'Are you sure you want to logout?' }),
      [
        { text: t('cancel'), style: 'cancel' },
        {
          text: t('logout'),
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
            } catch {
              Alert.alert(t('error', { defaultValue: 'Error' }), t('logoutFailed', { defaultValue: 'Failed to logout. Please try again.' }));
            }
          },
        },
      ]
    );
  };

  const handleThemeChange = async (mode: 'light' | 'dark' | 'auto') => {
    await setThemeMode(mode);
  };

  const handleLanguageChange = async (lang: 'en' | 'hi') => {
    await setLanguage(lang);
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.content}>
          <ThemedView style={styles.header}>
            <ThemedView style={[styles.avatar, { backgroundColor: colors.tint }]}>
              <ThemedText style={styles.avatarText}>
                {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
              </ThemedText>
            </ThemedView>
            <ThemedText type="title" style={styles.name}>
              {user?.name || 'User'}
            </ThemedText>
            <ThemedText style={[styles.email, { color: colors.tabIconDefault }]}>
              {user?.email || 'No email'}
            </ThemedText>
          </ThemedView>

          <ThemedView style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              {t('accountInformation')}
            </ThemedText>
            
            <ThemedView style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>{t('name')}</ThemedText>
              <ThemedText style={[styles.infoValue, { color: colors.tabIconDefault }]}>
                {user?.name || t('notSet')}
              </ThemedText>
            </ThemedView>

            <ThemedView style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>{t('email')}</ThemedText>
              <ThemedText style={[styles.infoValue, { color: colors.tabIconDefault }]}>
                {user?.email || t('notSet')}
              </ThemedText>
            </ThemedView>

            <ThemedView style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>{t('userID')}</ThemedText>
              <ThemedText style={[styles.infoValue, { color: colors.tabIconDefault }]}>
                {user?.id || t('notSet')}
              </ThemedText>
            </ThemedView>
          </ThemedView>

          <ThemedView style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              {t('settings')}
            </ThemedText>
            
            {/* Theme Switcher */}
            <ThemedView style={styles.settingRow}>
              <ThemedView style={styles.settingLeft}>
                <ThemedText style={styles.settingLabel}>{t('theme')}</ThemedText>
                <ThemedText style={[styles.settingSubtext, { color: colors.tabIconDefault }]}>
                  {themeMode === 'auto' ? t('auto') : themeMode === 'dark' ? t('darkMode') : t('lightMode')}
                </ThemedText>
              </ThemedView>
              <ThemedView style={styles.themeOptions}>
                <TouchableOpacity
                  style={[
                    styles.themeOption,
                    themeMode === 'light' && { backgroundColor: colors.tint, opacity: 1 },
                    themeMode !== 'light' && { backgroundColor: 'rgba(0,0,0,0.05)', opacity: 0.5 },
                  ]}
                  onPress={() => handleThemeChange('light')}>
                  <ThemedText
                    style={[
                      styles.themeOptionText,
                      themeMode === 'light' && { color: '#fff' },
                    ]}>
                    {t('lightMode')}
                  </ThemedText>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.themeOption,
                    themeMode === 'dark' && { backgroundColor: colors.tint, opacity: 1 },
                    themeMode !== 'dark' && { backgroundColor: 'rgba(0,0,0,0.05)', opacity: 0.5 },
                  ]}
                  onPress={() => handleThemeChange('dark')}>
                  <ThemedText
                    style={[
                      styles.themeOptionText,
                      themeMode === 'dark' && { color: '#fff' },
                    ]}>
                    {t('darkMode')}
                  </ThemedText>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.themeOption,
                    themeMode === 'auto' && { backgroundColor: colors.tint, opacity: 1 },
                    themeMode !== 'auto' && { backgroundColor: 'rgba(0,0,0,0.05)', opacity: 0.5 },
                  ]}
                  onPress={() => handleThemeChange('auto')}>
                  <ThemedText
                    style={[
                      styles.themeOptionText,
                      themeMode === 'auto' && { color: '#fff' },
                    ]}>
                    {t('auto')}
                  </ThemedText>
                </TouchableOpacity>
              </ThemedView>
            </ThemedView>

            {/* Language Switcher */}
            <ThemedView style={styles.settingRow}>
              <ThemedView style={styles.settingLeft}>
                <ThemedText style={styles.settingLabel}>{t('language')}</ThemedText>
                <ThemedText style={[styles.settingSubtext, { color: colors.tabIconDefault }]}>
                  {language === 'en' ? t('english') : t('hindi')}
                </ThemedText>
              </ThemedView>
              <ThemedView style={styles.languageOptions}>
                <TouchableOpacity
                  style={[
                    styles.languageOption,
                    language === 'en' && { backgroundColor: colors.tint, opacity: 1 },
                    language !== 'en' && { backgroundColor: 'rgba(0,0,0,0.05)', opacity: 0.5 },
                  ]}
                  onPress={() => handleLanguageChange('en')}>
                  <ThemedText
                    style={[
                      styles.languageOptionText,
                      language === 'en' && { color: '#fff' },
                    ]}>
                    {t('english')}
                  </ThemedText>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.languageOption,
                    language === 'hi' && { backgroundColor: colors.tint, opacity: 1 },
                    language !== 'hi' && { backgroundColor: 'rgba(0,0,0,0.05)', opacity: 0.5 },
                  ]}
                  onPress={() => handleLanguageChange('hi')}>
                  <ThemedText
                    style={[
                      styles.languageOptionText,
                      language === 'hi' && { color: '#fff' },
                    ]}>
                    {t('hindi')}
                  </ThemedText>
                </TouchableOpacity>
              </ThemedView>
            </ThemedView>
          </ThemedView>

          <ThemedView style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              {t('actions')}
            </ThemedText>
            
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.tint }]}
              onPress={handleLogout}>
              <ThemedText style={styles.actionButtonText}>{t('logout')}</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
  },
  name: {
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
  },
  actionButton: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  settingRow: {
    marginBottom: 20,
  },
  settingLeft: {
    marginBottom: 12,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  settingSubtext: {
    fontSize: 14,
  },
  themeOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  themeOption: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  themeOptionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  languageOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  languageOption: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  languageOptionText: {
    fontSize: 14,
    fontWeight: '500',
  },
});

