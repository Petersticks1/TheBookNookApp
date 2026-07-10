import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Iconify } from 'react-native-iconify';
import { colors, spacing, typography } from '@/constants/theme';

interface EmptyViewProps {
  message: string;
  icon?: string;
}

export const EmptyView = ({ message, icon }: EmptyViewProps) => (
  <View style={styles.container}>
    {icon && (
      <View style={{ marginBottom: spacing.md }}>
        <Iconify icon={icon} size={64} color={colors.text.secondary} />
      </View>
    )}
    <Text style={styles.message}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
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
