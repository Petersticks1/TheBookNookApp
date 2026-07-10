import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PrimaryButton } from './PrimaryButton';
import { colors, spacing, typography } from '@/constants/theme';

interface ErrorViewProps {
  message?: string;
  onRetry: () => void;
}

export const ErrorView = ({ message = 'Something went wrong.', onRetry }: ErrorViewProps) => (
  <View style={styles.container}>
    <Text style={styles.title}>Oops!</Text>
    <Text style={styles.message}>{message}</Text>
    <PrimaryButton title="Try Again" onPress={onRetry} />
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
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.error,
    marginBottom: spacing.sm,
  },
  message: {
    fontSize: typography.sizes.md,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
});
