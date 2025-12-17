import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Text,
} from 'react-native';
import Animated, { FadeInDown, FadeInUp, SlideInLeft } from 'react-native-reanimated';
import { theme } from '../../utils/theme';

type JournalEntry = {
  id: string;
  date: string;
  title: string;
  preview: string;
  emotion: string;
};

export default function JournalScreen() {
  const [entries, setEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      date: 'Today',
      title: 'Good news at work!',
      preview: 'Got promoted today, feeling great about it.',
      emotion: 'happy',
    },
    {
      id: '2',
      date: 'Yesterday',
      title: 'Tired but hopeful',
      preview: 'Had a long day but managed to complete my goals.',
      emotion: 'calm',
    },
  ]);

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={styles.header}
        entering={FadeInDown.duration(400)}
      >
        <Text style={styles.headerTitle}>Journal</Text>
        <Text style={styles.headerSubtitle}>Your thoughts & memories</Text>
      </Animated.View>

      <ScrollView style={styles.content}>
        <TouchableOpacity style={styles.newEntryButton}>
          <Text style={styles.newEntryButtonText}>+ New Entry</Text>
        </TouchableOpacity>

        {entries.map((entry: JournalEntry, idx: number) => (
          <Animated.View
            key={entry.id}
            entering={SlideInLeft.delay(idx * 100).duration(400)}
          >
            <TouchableOpacity style={styles.entryCard}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryDate}>{entry.date}</Text>
                <View
                  style={[
                    styles.emotionBadge,
                    { backgroundColor: getEmotionColor(entry.emotion) },
                  ]}
                >
                  <Text style={styles.emotionBadgeText}>
                    {entry.emotion}
                  </Text>
                </View>
              </View>
              <Text style={styles.entryTitle}>{entry.title}</Text>
              <Text style={styles.entryPreview}>{entry.preview}</Text>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </ScrollView>
    </SafeAreaView>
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
  };
  return emotionMap[emotion] || theme.colors.emotion.neutral;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerTitle: {
    fontSize: theme.typography.sizes['2xl'],
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  newEntryButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  newEntryButtonText: {
    color: theme.colors.background,
    fontWeight: '600',
    fontSize: theme.typography.sizes.base,
  },
  entryCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  entryDate: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textTertiary,
  },
  emotionBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.full,
  },
  emotionBadgeText: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: '600',
    color: theme.colors.background,
  },
  entryTitle: {
    fontSize: theme.typography.sizes.base,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  entryPreview: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
  },
});
