import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { spacing, typography } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { ThemeColors } from '@/constants/theme/colors';
import { Iconify } from 'react-native-iconify';

interface RatingProps {
  rating: number;
  reviewCount: number;
}

/**
 * Visual rating component for books.
 * Displays a star icon alongside the numeric rating out of 5 and the total review count.
 */
export const Rating = ({ rating, reviewCount }: RatingProps) => {
  const { colors } = useTheme();
  const styles = React.useMemo(() => getStyles(colors), [colors]);
  return (
    <View style={styles.container}>
      <View style={{ marginRight: spacing.xs }}>
        <Iconify icon="mdi:star" color={colors.rating} size={typography.sizes.md} />
      </View>
      <Text style={styles.rating}>{rating.toFixed(1)}</Text>
      <Text style={styles.reviewCount}>({reviewCount})</Text>
    </View>
  );
};

const getStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    color: colors.rating,
    fontSize: typography.sizes.md,
    marginRight: spacing.xs,
  },
  rating: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    color: colors.text.primary,
    marginRight: spacing.xs,
  },
  reviewCount: {
    fontSize: typography.sizes.xs,
    color: colors.text.light,
  },
});
