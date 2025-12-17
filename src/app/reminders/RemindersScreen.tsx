import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Text,
} from 'react-native';
import Animated, {
  FadeInDown,
  SlideInLeft,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { theme } from '../../utils/theme';

interface Reminder {
  id: string;
  time: string;
  message: string;
  isActive: boolean;
  emoji: string;
}

export default function RemindersScreen() {
  const [reminders, setReminders] = useState<Reminder[]>([
    {
      id: '1',
      time: '09:00 AM',
      message: 'Good morning! How are you feeling?',
      isActive: true,
      emoji: '☀️',
    },
    {
      id: '2',
      time: '12:00 PM',
      message: 'Lunch time! Remember to take a break.',
      isActive: true,
      emoji: '🍽️',
    },
    {
      id: '3',
      time: '06:00 PM',
      message: 'Evening check-in: Journal your thoughts?',
      isActive: false,
      emoji: '📝',
    },
  ]);

  const pulseScale = useSharedValue(1);

  useEffect(() => {
    pulseScale.value = withSpring(1.02);
  }, []);

  const pulseAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  const toggleReminder = (id: string) => {
    setReminders((prev: Reminder[]) =>
      prev.map((r: Reminder) =>
        r.id === id ? { ...r, isActive: !r.isActive } : r
      )
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={styles.header}
        entering={FadeInDown.duration(400)}
      >
        <Text style={styles.headerTitle}>Reminders</Text>
        <Text style={styles.headerSubtitle}>Daily check-ins</Text>
      </Animated.View>

      <ScrollView style={styles.content}>
        <Animated.View
          style={[styles.motivationalCard, pulseAnimStyle]}
          entering={FadeInDown.delay(100)}
        >
          <Text style={styles.motivationalEmoji}>💬</Text>
          <Text style={styles.motivationalText}>
            I'll check in with you daily to see how you're doing. You can snooze or skip anytime.
          </Text>
        </Animated.View>

        {reminders.map((reminder: Reminder, idx: number) => (
          <Animated.View
            key={reminder.id}
            entering={SlideInLeft.delay(200 + idx * 100).duration(400)}
          >
            <TouchableOpacity
              style={[
                styles.reminderCard,
                !reminder.isActive && styles.reminderCardDisabled,
              ]}
              onPress={() => toggleReminder(reminder.id)}
            >
              <View style={styles.reminderLeft}>
                <Text style={styles.reminderEmoji}>{reminder.emoji}</Text>
                <View style={styles.reminderTextContainer}>
                  <Text style={styles.reminderTime}>{reminder.time}</Text>
                  <Text
                    style={[
                      styles.reminderMessage,
                      !reminder.isActive && styles.reminderMessageDisabled,
                    ]}
                  >
                    {reminder.message}
                  </Text>
                </View>
              </View>
              <View
                style={[
                  styles.toggleSwitch,
                  reminder.isActive && styles.toggleSwitchActive,
                ]}
              >
                <View
                  style={[
                    styles.toggleKnob,
                    reminder.isActive && styles.toggleKnobActive,
                  ]}
                />
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}

        {/* Quick Actions */}
        <Animated.View entering={FadeInDown.delay(600)}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsContainer}>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionEmoji}>➕</Text>
              <Text style={styles.actionText}>Add Reminder</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionEmoji}>⚙️</Text>
              <Text style={styles.actionText}>Settings</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Notification Status */}
        <Animated.View
          style={styles.statusCard}
          entering={FadeInDown.delay(700)}
        >
          <Text style={styles.statusLabel}>Notifications Status</Text>
          <Text style={styles.statusValue}>✅ Enabled</Text>
          <Text style={styles.statusHint}>
            You'll receive daily reminders to check in with yourself.
          </Text>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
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
  motivationalCard: {
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.secondary,
  },
  motivationalEmoji: {
    fontSize: 32,
    marginBottom: theme.spacing.sm,
  },
  motivationalText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
  reminderCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  reminderCardDisabled: {
    opacity: 0.6,
  },
  reminderLeft: {
    flex: 1,
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  reminderEmoji: {
    fontSize: 24,
  },
  reminderTextContainer: {
    flex: 1,
  },
  reminderTime: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: '600',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  reminderMessage: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
  },
  reminderMessageDisabled: {
    color: theme.colors.textTertiary,
  },
  toggleSwitch: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.disabled,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleSwitchActive: {
    backgroundColor: theme.colors.primary,
  },
  toggleKnob: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: theme.colors.surface,
  },
  toggleKnobActive: {
    alignSelf: 'flex-end',
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.base,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  actionButton: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  actionEmoji: {
    fontSize: 24,
    marginBottom: theme.spacing.sm,
  },
  actionText: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  statusCard: {
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.success,
    marginBottom: theme.spacing.lg,
  },
  statusLabel: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
    marginBottom: 4,
  },
  statusValue: {
    fontSize: theme.typography.sizes.base,
    fontWeight: '700',
    color: theme.colors.success,
    marginBottom: theme.spacing.sm,
  },
  statusHint: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.textTertiary,
  },
});
