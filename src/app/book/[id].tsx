import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, Modal, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, Stack, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
  Easing
} from 'react-native-reanimated';
import { useGetBookDetailsQuery } from '@/redux/api/booksApi';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { addToCart } from '@/redux/slices/cartSlice';
import { LoadingView, ErrorView, BookPrice, Rating, PrimaryButton, CartBadge } from '@/components/common';
import { spacing, radius, typography } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { ThemeColors } from '@/constants/theme/colors';
import { Iconify } from 'react-native-iconify';

const { width, height } = Dimensions.get('window');

/**
 * Book Details Screen
 * Deep-dive into a specific book, fetched via its OpenLibrary ID.
 * Features a complex Reanimated animation that flies a clone of the book cover 
 * into a Floating Action Button (FAB) upon adding to cart.
 */
export default function BookDetailsScreen() {
  const { colors } = useTheme();
  const styles = React.useMemo(() => getStyles(colors), [colors]);

  const { id, author } = useLocalSearchParams<{ id: string; author?: string }>();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(state => state.cart.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Fetch full details for the specific book
  const { data: book, isLoading, isError, refetch } = useGetBookDetailsQuery(id);

  // Ensure users cannot add more books than are mocked in stock
  const currentCartItem = cartItems.find(item => item.id === id);
  const quantityInCart = currentCartItem ? currentCartItem.quantity : 0;
  const isMaxStockReached = book ? quantityInCart >= book.stock : false;

  // Animation and full-screen modal states
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPreviewVisible, setIsPreviewVisible] = useState(false);

  // Reanimated values for flying image to cart
  const flyX = useSharedValue(0);
  const flyY = useSharedValue(0);
  const flyScale = useSharedValue(1);
  const flyOpacity = useSharedValue(0);

  /**
   * Reanimated style for the duplicated flying book cover.
   */
  const flyingImageStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: flyX.value },
        { translateY: flyY.value },
        { scale: flyScale.value },
      ],
      opacity: flyOpacity.value,
    };
  });

  if (isLoading) return <LoadingView />;
  if (isError || !book) return <ErrorView onRetry={refetch} />;

  // Display author parsed from params (faster) or fallback to fetched details
  const displayAuthor = author && author !== 'Unknown Author' ? author : book.author;

  /**
   * Adds the item to the redux cart and runs a sequence of layout animations
   * moving a duplicate image across the screen into the cart FAB.
   */
  const handleAddToCart = () => {
    if (isAnimating) return;

    // Reset animation state
    setIsAnimating(true);
    flyOpacity.value = 1;
    flyX.value = 0;
    flyY.value = 0;
    flyScale.value = 1;

    // Dispatch redux action immediately so the cart badge updates and springs
    dispatch(addToCart(book));

    // Animate to FAB coordinates (bottom right)
    flyX.value = withTiming(width - 70, { duration: 600, easing: Easing.bezier(0.25, 0.1, 0.25, 1) });
    flyY.value = withTiming(height - 100, { duration: 600, easing: Easing.bezier(0.25, 0.1, 0.25, 1) });
    flyScale.value = withTiming(0.1, { duration: 600 });
    
    // Fade out and clean up JS thread state when done
    flyOpacity.value = withTiming(0, { duration: 600 }, (finished) => {
      if (finished) {
        runOnJS(setIsAnimating)(false);
      }
    });
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: book.title }} />
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Header Block: Image and Quick Stats */}
        <View style={styles.header}>
          <View style={styles.imageContainer}>
            <TouchableOpacity onPress={() => setIsPreviewVisible(true)} activeOpacity={0.9} disabled={!book.image}>
              {book.image ? (
                <Image
                  source={book.image}
                  style={styles.image}
                  contentFit="cover"
                  transition={300}
                />
              ) : (
                <View style={[styles.image, styles.fallbackImage]}>
                  <Iconify icon="mdi:book-open-page-variant" size={64} color={colors.text.secondary} />
                </View>
              )}
            </TouchableOpacity>

            {/* Ghost Image overlay that detaches and flies away on add */}
            {isAnimating && (
              <Animated.View style={[styles.flyingImageWrapper, flyingImageStyle]} pointerEvents="none">
                {book.image ? (
                  <Image source={book.image} style={styles.image} contentFit="cover" />
                ) : (
                  <View style={[styles.image, styles.fallbackImage]}>
                    <Iconify icon="mdi:book-open-page-variant" size={64} color={colors.text.secondary} />
                  </View>
                )}
              </Animated.View>
            )}
          </View>

          {/* Title and Ratings */}
          <View style={styles.headerInfo}>
            <Text style={styles.title}>{book.title}</Text>
            <Text style={styles.author}>{displayAuthor}</Text>
            <View style={styles.ratingWrapper}>
              <Rating rating={book.rating} reviewCount={book.reviewCount} />
            </View>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{book.category}</Text>
            </View>
          </View>
        </View>

        {/* Pricing Block */}
        <View style={styles.priceCard}>
          <View>
            <BookPrice price={book.price} size="lg" />
            <Text style={styles.stockText}>
              {book.stock > 0 && !isMaxStockReached ? `${book.stock} in stock` : 'Out of stock'}
            </Text>
          </View>
          <PrimaryButton
            title={book.stock > 0 && !isMaxStockReached ? "Add to Cart" : "Out of Stock"}
            onPress={handleAddToCart}
            disabled={book.stock === 0 || isMaxStockReached || isAnimating}
            style={styles.addButton}
          />
        </View>

        {/* Description Block */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>
            {book.description ? book.description.split(/----------|\*\*Contains\*\*/i)[0].trim() : 'No description available.'}
          </Text>
        </View>
      </ScrollView>

      {/* Persistent Floating Cart Button (shows if cart isn't empty, or during animation) */}
      {(cartCount > 0 || isAnimating) && (
        <TouchableOpacity
          style={styles.fab}
          activeOpacity={0.8}
          onPress={() => router.push('/cart')}
        >
          <Iconify icon="mdi:cart" size={24} color={colors.text.inverse} />
          <CartBadge count={cartCount} />
        </TouchableOpacity>
      )}

      {/* Full screen image preview modal */}
      <Modal
        visible={isPreviewVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsPreviewVisible(false)}
      >
        <TouchableOpacity 
          style={styles.modalBackground} 
          activeOpacity={1} 
          onPress={() => setIsPreviewVisible(false)}
        >
          <TouchableOpacity 
            style={styles.closeButton} 
            onPress={() => setIsPreviewVisible(false)}
          >
            <Iconify icon="mdi:close" size={32} color="#fff" />
          </TouchableOpacity>
          {book.image ? (
            <Image
              source={book.image}
              style={styles.modalImage}
              contentFit="contain"
            />
          ) : (
            <View style={[styles.modalImage, styles.fallbackImage, { backgroundColor: 'transparent', borderWidth: 0 }]}>
              <Iconify icon="mdi:book-open-page-variant" size={120} color="#fff" />
            </View>
          )}
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const getStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  imageContainer: {
    width: 120,
    height: 180,
    borderRadius: radius.md,
    backgroundColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
    zIndex: 2, // ensure it flies over other elements initially
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: radius.md,
  },
  fallbackImage: {
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  flyingImageWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 120,
    height: 180,
    zIndex: 1000,
  },
  headerInfo: {
    flex: 1,
    marginLeft: spacing.lg,
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  author: {
    fontSize: typography.sizes.md,
    color: colors.text.secondary,
    marginBottom: spacing.md,
  },
  ratingWrapper: {
    marginBottom: spacing.md,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  categoryText: {
    color: colors.primaryDark,
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold,
  },
  priceCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  stockText: {
    fontSize: typography.sizes.sm,
    color: colors.success,
    marginTop: spacing.xs,
  },
  addButton: {
    minWidth: 140,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: typography.sizes.md,
    color: colors.text.secondary,
    lineHeight: 24,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalImage: {
    width: '90%',
    height: '80%',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
    padding: spacing.sm,
  },
  fab: {
    position: 'absolute',
    bottom: 40,
    right: 20,
    backgroundColor: colors.primary,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    zIndex: 50,
  },
});
