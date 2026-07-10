import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import { removeFromCart, updateQuantity } from '@/redux/slices/cartSlice';
import { EmptyView, PrimaryButton, BookPrice } from '@/components/common';
import { QuantitySelector } from '@/components/cart/QuantitySelector';
import { spacing, radius, typography } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { ThemeColors } from '@/constants/theme/colors';

/**
 * Cart Screen
 * Displays items currently inside the Redux cart slice.
 * Allows users to adjust item quantities, remove items, and see the dynamic subtotal.
 */
export default function CartScreen() {
  const { colors } = useTheme();
  const styles = React.useMemo(() => getStyles(colors), [colors]);

  const router = useRouter();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(state => state.cart.items);

  // Pure mathematical derivation of the subtotal based on the current items array
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  /**
   * Dispatches an action to increment an item's quantity.
   */
  const handleIncrement = (id: string, current: number) => {
    dispatch(updateQuantity({ id, quantity: current + 1 }));
  };

  /**
   * Dispatches an action to decrement an item's quantity.
   * Automatically removes the item if the quantity drops below 1.
   */
  const handleDecrement = (id: string, current: number) => {
    if (current > 1) {
      dispatch(updateQuantity({ id, quantity: current - 1 }));
    } else {
      dispatch(removeFromCart(id));
    }
  };

  /**
   * Dispatches an action to completely remove an item from the cart.
   */
  const handleRemove = (id: string) => {
    dispatch(removeFromCart(id));
  };

  // Render an empty state if no items exist
  if (cartItems.length === 0) {
    return <EmptyView message="Your cart is currently empty. Start browsing to add some books!" icon="mdi:cart-outline" />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.cartItem}
            activeOpacity={0.8}
            onPress={() => router.push(`/book/${item.id}` as any)}
          >
            <Image source={item.image} style={styles.image} contentFit="cover" />

            <View style={styles.itemDetails}>
              <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
              <BookPrice price={item.price} />

              <View style={styles.actionsRow}>
                {/* Custom component to handle quantity +/- with stock limits */}
                <QuantitySelector
                  quantity={item.quantity}
                  onIncrement={() => handleIncrement(item.id, item.quantity)}
                  onDecrement={() => handleDecrement(item.id, item.quantity)}
                  maxQuantity={item.stock}
                />

                <TouchableOpacity onPress={() => handleRemove(item.id)} style={styles.removeBtn}>
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Persistent footer showing the calculated subtotal and checkout CTA */}
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Subtotal</Text>
          <BookPrice price={subtotal} size="lg" />
        </View>
        <PrimaryButton
          title="Proceed to Checkout"
          onPress={() => router.push('/checkout')}
        />
      </View>
    </View>
  );
}

const getStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContainer: {
    padding: spacing.md,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.md,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  image: {
    width: 60,
    height: 90,
    borderRadius: radius.sm,
    backgroundColor: colors.border,
  },
  itemDetails: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  removeBtn: {
    padding: spacing.xs,
  },
  removeText: {
    color: colors.error,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
  },
  footer: {
    backgroundColor: colors.surface,
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  totalLabel: {
    fontSize: typography.sizes.lg,
    color: colors.text.secondary,
    fontWeight: typography.weights.medium,
  },
});
