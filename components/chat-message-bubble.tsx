import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import type { ChatMessage } from '@/types/chat';

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const formatTime = (date: Date): string => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
  };

  if (message.isSent) {
    // Sent message (right side, blue)
    return (
      <ThemedView style={styles.messageContainer}>
        <ThemedView
          style={[
            styles.bubble,
            styles.sentBubble,
            { backgroundColor: colors.tint },
          ]}>
          <ThemedText style={styles.sentText}>{message.text}</ThemedText>
          <ThemedText style={styles.timeText}>{formatTime(message.timestamp)}</ThemedText>
        </ThemedView>
      </ThemedView>
    );
  } else {
    // Received message (left side, gray)
    return (
      <ThemedView style={styles.messageContainer}>
        <ThemedView style={styles.receivedContainer}>
          <ThemedView
            style={[
              styles.bubble,
              styles.receivedBubble,
              {
                backgroundColor: colorScheme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
              },
            ]}>
            <ThemedText style={[styles.userName, { color: colors.tint }]}>
              {message.userName}
            </ThemedText>
            <ThemedText style={styles.receivedText}>{message.text}</ThemedText>
            <ThemedText style={[styles.timeText, { color: colors.tabIconDefault }]}>
              {formatTime(message.timestamp)}
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>
    );
  }
}

const styles = StyleSheet.create({
  messageContainer: {
    marginVertical: 4,
    paddingHorizontal: 16,
  },
  bubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 16,
  },
  sentBubble: {
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  receivedContainer: {
    alignSelf: 'flex-start',
  },
  receivedBubble: {
    borderBottomLeftRadius: 4,
  },
  sentText: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 4,
  },
  receivedText: {
    fontSize: 16,
    marginTop: 4,
    marginBottom: 4,
  },
  userName: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  timeText: {
    fontSize: 10,
    opacity: 0.7,
    alignSelf: 'flex-end',
    marginTop: 4,
  },
});





