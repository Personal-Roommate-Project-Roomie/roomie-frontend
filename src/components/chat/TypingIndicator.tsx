import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
  Extrapolate,
  type SharedValue,
} from 'react-native-reanimated';
import { theme } from '../../utils/theme';

export default function TypingIndicator() {
  const anim1 = useSharedValue(0);
  const anim2 = useSharedValue(0);
  const anim3 = useSharedValue(0);

  React.useEffect(() => {
    anim1.value = withRepeat(
      withTiming(1, { duration: 800 }),
      -1,
      true
    );
    anim2.value = withRepeat(
      withTiming(1, { duration: 800 }),
      -1,
      true
    );
    anim3.value = withRepeat(
      withTiming(1, { duration: 800 }),
      -1,
      true
    );
  }, []);

  const createAnimStyle = (anim: SharedValue<number>, delay: number) =>
    useAnimatedStyle(() => {
      const progress = anim.value;
      const delayProgress = Math.max(0, progress - delay / 800);
      const opacity = interpolate(
        delayProgress,
        [0, 0.5, 1],
        [0.3, 1, 0.3],
        Extrapolate.CLAMP
      );
      const scale = interpolate(
        delayProgress,
        [0, 0.5, 1],
        [0.8, 1, 0.8],
        Extrapolate.CLAMP
      );

      return {
        opacity,
        transform: [{ scale }],
      };
    });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.dot,
          { backgroundColor: theme.colors.primary },
          createAnimStyle(anim1, 0),
        ]}
      />
      <Animated.View
        style={[
          styles.dot,
          { backgroundColor: theme.colors.primary },
          createAnimStyle(anim2, 200),
        ]}
      />
      <Animated.View
        style={[
          styles.dot,
          { backgroundColor: theme.colors.primary },
          createAnimStyle(anim3, 400),
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
