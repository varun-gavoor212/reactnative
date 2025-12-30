import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  View,
  ActivityIndicator,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MessageBubble } from '@/components/chat-message-bubble';
import { useTheme } from '@/contexts/ThemeContext';
import { useLocale } from '@/contexts/LocaleContext';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import type { ChatMessage } from '@/types/chat';

// Lazy load chat service to prevent Firebase import errors
let chatService: any = null;
const getChatService = () => {
  if (!chatService) {
    try {
      chatService = require('@/services/chat.service').chatService;
    } catch (error: any) {
      console.warn('⚠️ Chat service could not be loaded:', error?.message || error);
      // Return mock service
      return {
        sendMessage: async () => {
          console.warn('Chat service not available');
        },
        subscribeToMessages: () => {
          return () => {};
        },
      };
    }
  }
  return chatService;
};

export default function ChatScreen() {
  const { theme } = useTheme();
  const { t } = useLocale();
  const colors = Colors[theme];
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  // Subscribe to messages
  useEffect(() => {
    if (!user) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const service = getChatService();
    const unsubscribe = service.subscribeToMessages(user.id, (newMessages) => {
      setMessages(newMessages);
      setIsLoading(false);
      
      // Auto-scroll to bottom when new messages arrive
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    });

    // Set timeout to ensure loading state doesn't stay forever
    const timeout = setTimeout(() => {
      if (isLoading) {
        setIsLoading(false);
      }
    }, 2000);

    return () => {
      unsubscribe();
      clearTimeout(timeout);
    };
  }, [user]);

  const handleSend = async () => {
    if (!inputText.trim() || !user || isSending) return;

    const messageText = inputText.trim();
    setInputText('');
    setIsSending(true);

    try {
      const service = getChatService();
      await service.sendMessage(messageText, user);
      // Scroll to bottom after sending
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    } catch (error) {
      console.error('Error sending message:', error);
      // Restore input text on error
      setInputText(messageText);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>
          {t('chat')}
        </ThemedText>
        <ThemedText style={[styles.headerSubtitle, { color: colors.tabIconDefault }]}>
          {messages.length} {messages.length === 1 ? t('message') : t('messages')}
        </ThemedText>
      </ThemedView>

            {isLoading && messages.length === 0 ? (
              <ThemedView style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.tint} />
                <ThemedText style={[styles.loadingText, { color: colors.tabIconDefault }]}>
                  {t('loadingMessages')}
                </ThemedText>
              </ThemedView>
            ) : messages.length === 0 ? (
              <ThemedView style={styles.emptyState}>
                <ThemedText style={[styles.emptyStateIcon, { color: colors.tabIconDefault }]}>
                  💬
                </ThemedText>
                <ThemedText style={[styles.emptyStateText, { color: colors.tabIconDefault }]}>
                  {t('noMessages')}
                </ThemedText>
                <ThemedText style={[styles.emptyStateSubtext, { color: colors.tabIconDefault }]}>
                  {t('startConversation')}
                </ThemedText>
              </ThemedView>
      ) : (
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesList}
          contentContainerStyle={styles.messagesContent}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: false })}
          keyboardShouldPersistTaps="handled">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </ScrollView>
      )}

      <ThemedView
                 style={[
                   styles.inputContainer,
                   {
                     backgroundColor: colors.background,
                     borderTopColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                   },
                 ]}>
        <TextInput
                 style={[
                   styles.input,
                   {
                     backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                     color: colors.text,
                   },
                 ]}
                value={inputText}
                onChangeText={setInputText}
                placeholder={t('typeMessage')}
                placeholderTextColor={colors.tabIconDefault}
          multiline
          maxLength={500}
          editable={!isSending}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            {
              backgroundColor: inputText.trim() ? colors.tint : colors.tabIconDefault,
              opacity: inputText.trim() && !isSending ? 1 : 0.5,
            },
          ]}
          onPress={handleSend}
          disabled={!inputText.trim() || isSending}>
          {isSending ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <ThemedText style={styles.sendButtonText}>{t('send')}</ThemedText>
          )}
        </TouchableOpacity>
      </ThemedView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  headerTitle: {
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    paddingVertical: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    paddingBottom: Platform.OS === 'ios' ? 32 : 12,
    borderTopWidth: 1,
    alignItems: 'flex-end',
    gap: 8,
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 100,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    fontSize: 16,
  },
  sendButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 60,
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
