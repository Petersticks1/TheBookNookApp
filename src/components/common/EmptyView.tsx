import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Iconify } from 'react-native-iconify';
import { spacing, typography } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { ThemeColors } from '@/constants/theme/colors';

interface EmptyViewProps {
  message: string;
  icon?: string;
}

/**
 * Reusable placeholder view for empty states (e.g. empty cart, no search results).
 * Displays a descriptive message and an optional Iconify icon.
 */
export const EmptyView = ({ message, icon }: EmptyViewProps) => {
  const { colors } = useTheme();
  const styles = React.useMemo(() => getStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      {icon && (
        <View style={{ marginBottom: spacing.md }}>
          <Iconify icon={icon} size={64} color={colors.text.secondary} />
        </View>
      )}
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const getStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  message: {
    fontSize: typography.sizes.md,
    color: colors.text.secondary,
    textAlign: 'center',
  },
});
