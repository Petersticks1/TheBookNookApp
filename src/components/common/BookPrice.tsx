import React from 'react';
import { Text, StyleSheet, View, StyleProp, ViewStyle } from 'react-native';
import { typography } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { ThemeColors } from '@/constants/theme/colors';

interface BookPriceProps {
  price: number;
  style?: StyleProp<ViewStyle>;
  size?: 'md' | 'lg';
}

/**
 * Standardized component for rendering book prices.
 * Highlights the currency symbol with the primary theme color.
 * Supports a "large" size variant for detail screens.
 */
export const BookPrice = ({ price, style, size = 'md' }: BookPriceProps) => {
  const { colors } = useTheme();
  const styles = React.useMemo(() => getStyles(colors), [colors]);
  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.currency, size === 'lg' && styles.currencyLg]}>$</Text>
      <Text style={[styles.amount, size === 'lg' && styles.amountLg]}>
        {price.toFixed(2)}
      </Text>
    </View>
  );
};

const getStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  currency: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.primary,
    marginTop: 2,
  },
  currencyLg: {
    fontSize: typography.sizes.md,
    marginTop: 4,
  },
  amount: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.text.primary,
  },
  amountLg: {
    fontSize: typography.sizes.xxl,
  },
});
