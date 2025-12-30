import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { useLocale } from '@/contexts/LocaleContext';
import { useTheme } from '@/contexts/ThemeContext';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

export default function HomeScreen() {
  const { theme } = useTheme();
  const { t } = useLocale();
  const colors = Colors[theme];
  const { user } = useAuth();

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.content}>
                <ThemedView style={styles.header}>
                  <ThemedText type="title" style={styles.title}>
                    {t('welcome')}{user?.name ? `, ${user.name}` : ''}!
                  </ThemedText>
                  <ThemedText style={[styles.subtitle, { color: colors.tabIconDefault }]}>
                    {t('homeDashboard')}
                  </ThemedText>
                </ThemedView>

          {user && (
            <ThemedView style={styles.userCard}>
              <ThemedView style={styles.userCardHeader}>
                <ThemedView style={[styles.avatar, { backgroundColor: colors.tint }]}>
                  <ThemedText style={styles.avatarText}>
                    {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
                  </ThemedText>
                </ThemedView>
                <ThemedView style={styles.userInfo}>
                  <ThemedText style={styles.userName}>{user.name || 'User'}</ThemedText>
                  <ThemedText style={[styles.userEmail, { color: colors.tabIconDefault }]}>
                    {user.email}
                  </ThemedText>
                </ThemedView>
              </ThemedView>
            </ThemedView>
          )}

          <ThemedView style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Quick Actions
            </ThemedText>
            
            <ThemedView style={styles.quickActions}>
              <TouchableOpacity
                style={styles.actionCard}
                onPress={() => router.push('/chat')}
                activeOpacity={0.7}>
                <ThemedText style={styles.actionIcon}>💬</ThemedText>
                <ThemedText style={styles.actionTitle}>Chat</ThemedText>
                <ThemedText style={[styles.actionSubtitle, { color: colors.tabIconDefault }]}>
                  Start a conversation
                </ThemedText>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionCard}
                onPress={() => router.push('/profile')}
                activeOpacity={0.7}>
                <ThemedText style={styles.actionIcon}>👤</ThemedText>
                <ThemedText style={styles.actionTitle}>Profile</ThemedText>
                <ThemedText style={[styles.actionSubtitle, { color: colors.tabIconDefault }]}>
                  Manage your account
                </ThemedText>
              </TouchableOpacity>
            </ThemedView>
          </ThemedView>

          <ThemedView style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Account Information
            </ThemedText>
            
                  <ThemedView style={styles.infoCard}>
                    <ThemedView style={styles.infoRow}>
                      <ThemedText style={styles.infoLabel}>{t('userID')}</ThemedText>
                      <ThemedText style={[styles.infoValue, { color: colors.tabIconDefault }]}>
                        {user?.id || 'N/A'}
                      </ThemedText>
                    </ThemedView>

                    <ThemedView style={styles.infoRow}>
                      <ThemedText style={styles.infoLabel}>{t('email')}</ThemedText>
                      <ThemedText style={[styles.infoValue, { color: colors.tabIconDefault }]}>
                        {user?.email || t('notSet')}
                      </ThemedText>
                    </ThemedView>

                    {user?.name && (
                      <ThemedView style={styles.infoRow}>
                        <ThemedText style={styles.infoLabel}>{t('name')}</ThemedText>
                        <ThemedText style={[styles.infoValue, { color: colors.tabIconDefault }]}>
                          {user.name}
                        </ThemedText>
                      </ThemedView>
                    )}
                  </ThemedView>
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
    marginTop: 20,
    marginBottom: 30,
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  userCard: {
    marginBottom: 30,
    padding: 20,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
  },
  userCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 12,
    textAlign: 'center',
  },
  infoCard: {
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
    padding: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
  },
});
