/**
 * Animation utilities
 * Reusable animation configs for consistent motion design
 */

export const AnimationPresets = {
  // Durations (ms)
  duration: {
    fast: 200,
    normal: 400,
    slow: 600,
  },

  // Easing
  easing: {
    easeOut: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    easeIn: 'cubic-bezier(0.42, 0, 1, 1)',
    easeInOut: 'cubic-bezier(0.42, 0, 0.58, 1)',
  },

  // Common animations
  fadeIn: {
    duration: 300,
    from: { opacity: 0 },
    to: { opacity: 1 },
  },

  slideUp: {
    duration: 400,
    from: { transform: 'translateY(20px)', opacity: 0 },
    to: { transform: 'translateY(0)', opacity: 1 },
  },

  slideIn: {
    duration: 400,
    from: { transform: 'translateX(-20px)', opacity: 0 },
    to: { transform: 'translateX(0)', opacity: 1 },
  },

  bounce: {
    duration: 500,
    from: { transform: 'scale(0.8)', opacity: 0 },
    to: { transform: 'scale(1)', opacity: 1 },
  },
};

/**
 * Emotion-based animation configs
 */
export const getEmotionAnimation = (emotion: string) => {
  const emotionAnimations: Record<string, any> = {
    happy: { scale: 1.05, duration: 300 },
    sad: { scale: 0.95, opacity: 0.8, duration: 500 },
    calm: { duration: 600, delay: 100 },
    energetic: { scale: 1.1, duration: 200 },
    anxious: { vibration: 'subtle', duration: 400 },
    neutral: { duration: 400 },
  };

  return emotionAnimations[emotion] || emotionAnimations.neutral;
};

/**
 * Micro-interaction animations
 */
export const MicroInteractions = {
  // Button press feedback
  buttonPress: {
    scale: 0.95,
    duration: 100,
  },

  // Success feedback
  success: {
    scale: 1.1,
    duration: 300,
  },

  // Error feedback
  shake: {
    translateX: [-10, 10, -10, 10, 0],
    duration: 400,
  },

  // Loading spinner
  spin: {
    rotate: '360deg',
    duration: 1000,
  },
};
