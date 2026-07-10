import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming, runOnJS } from 'react-native-reanimated';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { Book } from '@/types';
import { spacing, radius, typography } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { ThemeColors } from '@/constants/theme/colors';
import { BookPrice, Rating } from '@/components/common';
import { Iconify } from 'react-native-iconify';
import { useAppDispatch } from '@/redux/hooks';
import { addToCart } from '@/redux/slices/cartSlice';
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

interface BookCardProps {
  book: Book;
}

/**
 * A highly interactive card component displaying book information.
 * Uses Reanimated for press-in scale effects and a complex "fly to cart" animation.
 * Optimized with React.memo to prevent unnecessary re-renders in FlatLists.
 */
export const BookCard = React.memo(({ book }: BookCardProps) => {
  const { theme, colors } = useTheme();
  const styles = React.useMemo(() => getStyles(colors), [colors]);

  const router = useRouter();
  
  // Shared value for the press scale animation
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const dispatch = useAppDispatch();
  const [isAnimating, setIsAnimating] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  // Shared values for the flying ghost image when adding to cart
  const flyX = useSharedValue(0);
  const flyY = useSharedValue(0);
  const flyScale = useSharedValue(1);
  const flyOpacity = useSharedValue(0);

  const flyingImageStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: flyX.value },
      { translateY: flyY.value },
      { scale: flyScale.value },
    ],
    opacity: flyOpacity.value,
  }));

  /**
   * Handles adding a book to the cart and triggers the flying animation.
   * Calculates the exact trajectory based on the touch event's pageY coordinate.
   */
  const handleAddToCart = (e: any) => {
    if (isAnimating) return;

    const { pageY } = e.nativeEvent;

    setIsAnimating(true);
    flyOpacity.value = 1;
    flyX.value = 0;
    flyY.value = 0;
    flyScale.value = 1;

    // Dispatch redux action immediately for UI responsiveness
    dispatch(addToCart(book));

    // Fly towards bottom right (cart icon in tab bar)
    const travelY = height - pageY + 20;
    flyX.value = withTiming(width - 120, { duration: 600 });
    flyY.value = withTiming(travelY, { duration: 600 });
    flyScale.value = withTiming(0.1, { duration: 600 });
    
    flyOpacity.value = withTiming(0, { duration: 600 }, (finished) => {
      if (finished) {
        runOnJS(setIsAnimating)(false);
      }
    });
  };

  const handlePress = () => {
    router.push({
      pathname: '/book/[id]',
      params: { id: book.id, author: book.author }
    });
  };

  return (
    <Animated.View style={[styles.container, animatedStyle, isAnimating && { zIndex: 100 }]}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        style={styles.touchable}
        accessibilityRole="button"
        accessibilityLabel={`View details for ${book.title}`}
      >
        <View style={styles.imageContainer}>
          {book.image ? (
            <>
              {loading && (
                <View style={[StyleSheet.absoluteFillObject, { overflow: 'hidden', borderRadius: radius.sm, zIndex: 1 }]}>
                  <SkeletonPlaceholder 
                    backgroundColor={theme === 'dark' ? colors.border : '#E5E7EB'} 
                    highlightColor={theme === 'dark' ? colors.surface : '#F3F4F6'}
                  >
                    <SkeletonPlaceholder.Item width={80} height={120} />
                  </SkeletonPlaceholder>
                </View>
              )}
              <Image
                source={book.image}
                style={[styles.image, loading ? { opacity: 0, position: 'absolute' } : { opacity: 1 }]}
                contentFit="cover"
                transition={300}
                onLoadEnd={() => setLoading(false)}
              />
            </>
          ) : (
            <View style={[styles.image, styles.fallbackImage]}>
              <Iconify icon="mdi:book-open-page-variant" size={48} color={colors.text.secondary} />
            </View>
          )}
          
          {/* Ghost image overlay used for the add to cart animation */}
          {isAnimating && (
            <Animated.View style={[styles.flyingImageWrapper, flyingImageStyle]} pointerEvents="none">
              {book.image ? (
                <Image source={book.image} style={styles.image} contentFit="cover" />
              ) : (
                <View style={[styles.image, styles.fallbackImage]}>
                  <Iconify icon="mdi:book-open-page-variant" size={48} color={colors.text.secondary} />
                </View>
              )}
            </Animated.View>
          )}
        </View>

        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={2}>{book.title}</Text>
          <Text style={styles.author} numberOfLines={1}>{book.author}</Text>
          <Rating rating={book.rating} reviewCount={book.reviewCount} />
          
          <View style={styles.footer}>
            <BookPrice price={book.price} />
            <TouchableOpacity
              onPress={(e) => handleAddToCart(e)}
              style={styles.cartButton}
              accessibilityLabel={`Add ${book.title} to cart`}
            >
              <Iconify icon="mdi:cart-plus" size={20} color={colors.primaryDark} />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
});

const getStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    marginHorizontal: spacing.md,
  },
  touchable: {
    flexDirection: 'row',
    padding: spacing.sm,
  },
  imageContainer: {
    width: 80,
    height: 120,
    borderRadius: radius.sm,
    backgroundColor: colors.border,
    zIndex: 2,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: radius.sm,
  },
  skeleton: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.border,
    borderRadius: radius.sm,
    zIndex: 1,
  },
  fallbackImage: {
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  flyingImageWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 80,
    height: 120,
    zIndex: 1000,
  },
  content: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  author: {
    fontSize: typography.sizes.sm,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  footer: {
    marginTop: 'auto',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cartButton: {
    padding: spacing.xs,
    backgroundColor: colors.primaryLight,
    borderRadius: radius.full,
  },
});
