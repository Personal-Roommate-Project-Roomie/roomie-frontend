import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { FadeInRight, FadeInLeft } from 'react-native-reanimated';
import { theme } from '../../utils/theme';
import type { Message } from '../../store/useChatStore';

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.sender === 'user';
  const emotionColor = getEmotionColor(message.emotion || 'neutral');

  return (
    <Animated.View
      entering={isUser ? FadeInRight : FadeInLeft}
      style={[styles.container, isUser && styles.userContainer]}
    >
      <View
        style={[
          styles.bubble,
          isUser ? styles.userBubble : styles.aiBubble,
        ]}
      >
        {!isUser && (
          <View
            style={[styles.emotionIndicator, { backgroundColor: emotionColor }]}
          />
        )}
        <Text style={[styles.text, isUser && styles.userText]}>
          {message.text}
        </Text>
        <Text style={[styles.timestamp, isUser && styles.userTimestamp]}>
          {new Date(message.timestamp).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
      </View>
    </Animated.View>
  );
}

function getEmotionColor(emotion: string): string {
  const emotionMap: Record<string, string> = {
    happy: theme.colors.emotion.happy,
    sad: theme.colors.emotion.sad,
    anxious: theme.colors.emotion.anxious,
    calm: theme.colors.emotion.calm,
    energetic: theme.colors.emotion.energetic,
    neutral: theme.colors.emotion.neutral,
    urgent: theme.colors.emotion.anxious,
  };
  return emotionMap[emotion] || theme.colors.emotion.neutral;
}

const styles = StyleSheet.create({
  container: {
    marginVertical: theme.spacing.sm,
    alignItems: 'flex-start',
  },
  userContainer: {
    alignItems: 'flex-end',
  },
  bubble: {
    maxWidth: '85%',
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
  },
  userBubble: {
    backgroundColor: theme.colors.primary,
  },
  aiBubble: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  emotionIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 8,
  },
  text: {
    fontSize: theme.typography.sizes.base,
    color: theme.colors.textPrimary,
    flex: 1,
  },
  userText: {
    color: theme.colors.background,
  },
  timestamp: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.textTertiary,
    marginTop: theme.spacing.xs,
  },
  userTimestamp: {
    color: theme.colors.background,
    opacity: 0.8,
  },
});
