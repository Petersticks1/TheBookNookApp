import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withSequence, withTiming } from 'react-native-reanimated';
import { typography } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { ThemeColors } from '@/constants/theme/colors';

interface CartBadgeProps {
  count: number;
}

/**
 * An animated notification badge designed for the cart icon.
 * Triggers a bounce and blink sequence whenever the count prop updates.
 */
export const CartBadge = ({ count }: CartBadgeProps) => {
  const { colors } = useTheme();
  const styles = React.useMemo(() => getStyles(colors), [colors]);

  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  // Trigger animation sequence whenever the count is updated (e.g. item added to cart)
  useEffect(() => {
    if (count > 0) {
      // Exaggerated bounce effect
      scale.value = withSequence(
        withTiming(1.4, { duration: 100 }),
        withSpring(1, { damping: 4, stiffness: 200 })
      );

      // Fast blink effect
      opacity.value = withSequence(
        withTiming(0.3, { duration: 100 }),
        withTiming(1, { duration: 200 })
      );
    }
  }, [count, scale, opacity]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  if (count === 0) return null;

  return (
    <Animated.View style={[styles.badge, animatedStyle]}>
      <Text style={styles.text}>{count > 99 ? '99+' : count}</Text>
    </Animated.View>
  );
};

const getStyles = (colors: ThemeColors) => StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: colors.error,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    zIndex: 10,
  },
  text: {
    color: colors.text.inverse,
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
  },
});
