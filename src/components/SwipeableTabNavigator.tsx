import React, { useRef, useCallback, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { useNavigation, useNavigationState } from '@react-navigation/native';
import { runOnJS, useSharedValue } from 'react-native-reanimated';
import type { NavigationProp } from '@react-navigation/native';

interface SwipeableTabNavigatorProps {
  children: React.ReactNode;
  tabNames: string[];
}

export default function SwipeableTabNavigator({ 
  children, 
  tabNames 
}: SwipeableTabNavigatorProps) {
  const navigation = useNavigation<NavigationProp<any>>();
  const currentIndex = useNavigationState(state => {
    const route = state.routes[state.index];
    if (route.state) {
      return route.state.index || 0;
    }
    return 0;
  });

  const lastSwipeTime = useRef(0);
  const tabNamesRef = useRef(tabNames);
  const currentIndexRef = useRef(currentIndex);
  
  const SWIPE_COOLDOWN = 300; // ms between swipes to prevent too rapid switching
  
  const currentIndexSV = useSharedValue(currentIndex);
  const tabCount = useSharedValue(tabNames.length);
  
  // Update refs and shared values
  React.useEffect(() => {
    tabNamesRef.current = tabNames;
    currentIndexRef.current = currentIndex;
    currentIndexSV.value = currentIndex;
    tabCount.value = tabNames.length;
  }, [currentIndex, tabNames, currentIndexSV, tabCount]);
  
  const handleSwipeLeft = useCallback(() => {
    const idx = currentIndexRef.current;
    const names = tabNamesRef.current;
    if (idx < names.length - 1) {
      navigation.navigate(names[idx + 1]);
    }
  }, [navigation]);
  
  const handleSwipeRight = useCallback(() => {
    const idx = currentIndexRef.current;
    const names = tabNamesRef.current;
    if (idx > 0) {
      navigation.navigate(names[idx - 1]);
    }
  }, [navigation]);

  const panGesture = useMemo(() => Gesture.Pan()
    .onEnd((event) => {
      'worklet';
      const now = Date.now();
      if (now - lastSwipeTime.current < SWIPE_COOLDOWN) {
        return;
      }

      const SWIPE_THRESHOLD = 100; // Minimum horizontal distance to trigger swipe
      const MAX_VERTICAL_DEVIATION = 150; // Maximum vertical movement allowed

      // Check if the gesture is primarily horizontal
      if (Math.abs(event.translationY) > MAX_VERTICAL_DEVIATION) {
        return;
      }

      // Swipe right (go to previous tab)
      if (event.translationX > SWIPE_THRESHOLD && currentIndexSV.value > 0) {
        lastSwipeTime.current = now;
        runOnJS(handleSwipeRight)();
      }
      // Swipe left (go to next tab)
      else if (event.translationX < -SWIPE_THRESHOLD && currentIndexSV.value < tabCount.value - 1) {
        lastSwipeTime.current = now;
        runOnJS(handleSwipeLeft)();
      }
    }), [currentIndexSV, tabCount, handleSwipeLeft, handleSwipeRight]);

  return (
    <GestureDetector gesture={panGesture}>
      <View style={styles.container}>
        {children}
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
