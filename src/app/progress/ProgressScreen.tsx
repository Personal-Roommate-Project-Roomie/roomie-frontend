import React, { useRef } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Text } from 'react-native';
import Animated, {
  FadeInDown,
  SlideInUp,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { theme } from '../../utils/theme';

export default function ProgressScreen() {
  const moodChartHeight = useSharedValue(0);

  React.useEffect(() => {
    moodChartHeight.value = withSpring(200);
  }, []);

  const chartAnimStyle = useAnimatedStyle(() => ({
    height: moodChartHeight.value,
  }));

  const stats = [
    { label: 'Streak', value: '7 days', icon: '🔥' },
    { label: 'Points', value: '450 pts', icon: '⭐' },
    { label: 'Level', value: 'Explorer', icon: '🎯' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={styles.header}
        entering={FadeInDown.duration(400)}
      >
        <Text style={styles.headerTitle}>Progress</Text>
        <Text style={styles.headerSubtitle}>Your growth journey</Text>
      </Animated.View>

      <ScrollView style={styles.content}>
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map((stat, idx) => (
            <Animated.View
              key={stat.label}
              style={styles.statCard}
              entering={SlideInUp.delay(idx * 100).duration(400)}
            >
              <Text style={styles.statIcon}>{stat.icon}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
            </Animated.View>
          ))}
        </View>

        {/* Mood Trend */}
        <Animated.View
          style={[styles.moodCard, chartAnimStyle]}
          entering={FadeInDown.delay(300)}
        >
          <Text style={styles.moodTitle}>Weekly Mood Trend</Text>
          <View style={styles.chartPlaceholder}>
            <Text style={styles.chartText}>📊 Chart visualization here</Text>
          </View>
        </Animated.View>

        {/* Badges Section */}
        <Animated.View entering={FadeInDown.delay(400)}>
          <Text style={styles.sectionTitle}>Badges Earned</Text>
          <View style={styles.badgesContainer}>
            {['✨', '💪', '🎉', '🧠'].map((badge, idx) => (
              <Animated.View
                key={idx}
                style={styles.badgeItem}
                entering={SlideInUp.delay(500 + idx * 100)}
              >
                <Text style={styles.badgeEmoji}>{badge}</Text>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {/* Insights */}
        <Animated.View
          style={styles.insightCard}
          entering={FadeInDown.delay(600)}
        >
          <Text style={styles.insightTitle}>📈 This Week's Insights</Text>
          <Text style={styles.insightText}>
            Your mood improved 15% this week! You're most positive on weekends.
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
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  statIcon: {
    fontSize: 28,
    marginBottom: theme.spacing.sm,
  },
  statLabel: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.textSecondary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: theme.typography.sizes.base,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  moodCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
  },
  moodTitle: {
    fontSize: theme.typography.sizes.base,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
  },
  chartPlaceholder: {
    height: 100,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartText: {
    color: theme.colors.textTertiary,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.base,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
  },
  badgesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  badgeItem: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  badgeEmoji: {
    fontSize: 32,
  },
  insightCard: {
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
  },
  insightTitle: {
    fontSize: theme.typography.sizes.base,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
  },
  insightText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
  },
});
