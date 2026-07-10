import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Alert } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { useAppDispatch } from '@/redux/hooks';
import { clearCart } from '@/redux/slices/cartSlice';
import { Iconify } from 'react-native-iconify';
import { PrimaryButton } from '@/components/common';
import { spacing, radius, typography } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { ThemeColors } from '@/constants/theme/colors';

/**
 * Checkout Screen
 * A simulated checkout flow that validates input and simulates a network call.
 * Uses Reanimated for a celebratory success animation upon completion.
 */
export default function CheckoutScreen() {
  const { colors } = useTheme();
  const styles = React.useMemo(() => getStyles(colors), [colors]);

  const router = useRouter();
  const dispatch = useAppDispatch();

  // Local form state
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [card, setCard] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Reanimated values for the success badge popping in
  const scale = useSharedValue(0.5);
  const opacity = useSharedValue(0);

  /**
   * Validates input, simulates an API delay, and triggers completion state.
   */
  const handleCheckout = () => {
    if (!name.trim() || !address.trim() || !card.trim()) {
      Alert.alert('Missing Fields', 'Please fill in all checkout details.');
      return;
    }

    setLoading(true);

    // Simulate an async checkout API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      
      // Clear the redux cart
      dispatch(clearCart());

      // Trigger the success badge pop-in animation
      opacity.value = withTiming(1, { duration: 400 });
      scale.value = withSpring(1, { damping: 10, stiffness: 100 });

      // Navigate back to home root after 3 seconds
      setTimeout(() => {
        router.dismissAll();
        router.replace('/');
      }, 3000);
    }, 1500);
  };

  /**
   * Animated style bound to the shared values for the success view.
   */
  const successAnimatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  // Render the success state overlay if checkout succeeds
  if (success) {
    return (
      <View style={styles.successContainer}>
        {/* Hide header on success screen */}
        <Stack.Screen options={{ headerShown: false }} />
        <Animated.View style={[styles.successBadge, successAnimatedStyle]}>
          <Iconify icon="mdi:check" size={48} color={colors.success} />
        </Animated.View>
        <Animated.Text style={[styles.successText, successAnimatedStyle]}>
          Order Confirmed!
        </Animated.Text>
        <Animated.Text style={[styles.successSubtext, successAnimatedStyle]}>
          Thank you for shopping at The Book Nook.
        </Animated.Text>
      </View>
    );
  }

  // Render checkout form
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: 'Checkout' }} />

      <Text style={styles.sectionTitle}>Shipping Details</Text>
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Shipping Address"
        value={address}
        onChangeText={setAddress}
        multiline
        numberOfLines={3}
      />

      <Text style={styles.sectionTitle}>Payment Details</Text>
      <TextInput
        style={styles.input}
        placeholder="Card Number"
        value={card}
        onChangeText={setCard}
        keyboardType="numeric"
        maxLength={16}
      />

      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Place Order"
          onPress={handleCheckout}
          loading={loading}
        />
      </View>
    </ScrollView>
  );
}

const getStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.text.primary,
    marginBottom: spacing.md,
    marginTop: spacing.md,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    fontSize: typography.sizes.md,
    color: colors.text.primary,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    marginTop: spacing.xl,
  },
  successContainer: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  successBadge: {
    width: 100,
    height: 100,
    backgroundColor: colors.surface,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  successText: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.text.inverse,
    marginBottom: spacing.sm,
  },
  successSubtext: {
    fontSize: typography.sizes.md,
    color: colors.primaryLight,
    textAlign: 'center',
  },
});
