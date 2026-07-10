import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withDelay,
    Easing,
    interpolateColor
} from 'react-native-reanimated';
import { Iconify } from 'react-native-iconify';

import { useTheme } from '@/context/ThemeContext';
import { ThemeColors } from '@/constants/theme/colors';
import { spacing, typography, radius } from '@/constants/theme';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { setHasLaunched } from '@/utils/storage';

const { width } = Dimensions.get('window');

/**
 * Welcome / Entry Screen
 * Displayed to the user on their first ever launch of the app.
 * Features a complex Reanimated v4 3D book-opening animation.
 */
export default function WelcomeScreen() {
    const { colors } = useTheme();
    const styles = React.useMemo(() => getStyles(colors), [colors]);
    const router = useRouter();

    // Reanimated shared values for driving animations
    const bookOpenValue = useSharedValue(0);
    const fadeAppearsValue = useSharedValue(0);

    // Trigger animations after component mounts and layout is painted
    useEffect(() => {
        const timeout = setTimeout(() => {
            requestAnimationFrame(() => {
                // Animate the book cover opening from 0 to 1
                bookOpenValue.value = withDelay(
                    300,
                    withTiming(1, { duration: 1200, easing: Easing.bezier(0.25, 0.1, 0.25, 1) })
                );

                // Fade in the textual content and CTA button sequentially
                fadeAppearsValue.value = withDelay(
                    1000,
                    withTiming(1, { duration: 800 })
                );
            });
        }, 400);

        return () => clearTimeout(timeout);
    }, []);

    /**
     * Animated style for the front cover of the book.
     * Uses a 3D perspective to rotate the cover along the Y-axis.
     */
    const frontCoverStyle = useAnimatedStyle(() => {
        // Rotate from 0 to -160 degrees based on the shared value
        const rotateY = `${bookOpenValue.value * -160}deg`;
        return {
            transform: [
                { perspective: 1000 },
                { rotateY }
            ],
            transformOrigin: 'left',
        };
    });

    /**
     * Animated style for fading in and translating the text/button.
     */
    const contentStyle = useAnimatedStyle(() => {
        return {
            opacity: fadeAppearsValue.value,
            transform: [{ translateY: 20 * (1 - fadeAppearsValue.value) }]
        };
    });

    /**
     * Handles the start action.
     * Sets a flag in local storage to prevent this screen from showing again,
     * then navigates directly to the main tabs layout.
     */
    const handleStart = async () => {
        await setHasLaunched();
        router.replace('/(tabs)');
    };

    return (
        <View style={styles.container}>
            {/* 3D Book Animation Container */}
            <View style={styles.bookContainer}>
                {/* Back cover and internal pages (revealed when cover opens) */}
                <View style={styles.bookBack}>
                    <View style={styles.pagesLayer} />
                    <View style={styles.pagesLayer2} />
                    <View style={styles.bookInside}>
                        <Iconify icon="mdi:book-heart" size={64} color={colors.primary} />
                    </View>
                </View>

                {/* Front cover (animates open) */}
                <Animated.View style={[styles.bookFront, frontCoverStyle]}>
                    <View style={styles.frontCoverContent}>
                        <Iconify icon="mdi:book-open-page-variant" size={48} color={colors.surface} />
                        <Text style={styles.frontCoverTitle}>Book Nook</Text>
                    </View>
                </Animated.View>
            </View>

            {/* Fading Welcome Text */}
            <Animated.View style={[styles.textContainer, contentStyle]}>
                <Text style={styles.title}>Welcome to Book Nook</Text>
                <Text style={styles.subtitle}>
                    Your personal bookstore. Browse top titles, search for your favorites, and checkout with ease.
                </Text>
            </Animated.View>

            {/* Fading CTA Button */}
            <Animated.View style={[styles.buttonContainer, contentStyle]}>
                <PrimaryButton
                    title="Start browsing"
                    onPress={handleStart}
                    style={styles.button}
                />
            </Animated.View>
        </View>
    );
}

const getStyles = (colors: ThemeColors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.xl,
    },
    bookContainer: {
        width: width * 0.45,
        height: width * 0.65,
        marginBottom: spacing.xxl * 2,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    bookBack: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: colors.primaryDark,
        borderRadius: radius.md,
        borderTopLeftRadius: radius.xl,
        borderBottomLeftRadius: radius.xl,
        shadowColor: '#000',
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 5,
    },
    pagesLayer: {
        position: 'absolute',
        top: 4,
        bottom: 4,
        left: 8,
        right: 4,
        backgroundColor: colors.border,
        borderTopRightRadius: radius.md,
        borderBottomRightRadius: radius.md,
    },
    pagesLayer2: {
        position: 'absolute',
        top: 8,
        bottom: 8,
        left: 12,
        right: 6,
        backgroundColor: colors.surface,
        borderTopRightRadius: radius.md,
        borderBottomRightRadius: radius.md,
    },
    bookInside: {
        position: 'absolute',
        top: 10,
        bottom: 10,
        left: 14,
        right: 8,
        backgroundColor: colors.background,
        borderTopRightRadius: radius.sm,
        borderBottomRightRadius: radius.sm,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bookFront: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: colors.primary,
        borderRadius: radius.md,
        borderTopLeftRadius: radius.xl,
        borderBottomLeftRadius: radius.xl,
        justifyContent: 'center',
        alignItems: 'center',
        borderLeftWidth: 10,
        borderLeftColor: 'rgba(0,0,0,0.1)', // book spine effect
        zIndex: 10,
        backfaceVisibility: 'hidden',
    },
    frontCoverContent: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    frontCoverTitle: {
        color: colors.surface,
        fontSize: typography.sizes.xl,
        fontWeight: typography.weights.bold,
        marginTop: spacing.md,
        textAlign: 'center',
    },
    textContainer: {
        alignItems: 'center',
        marginBottom: spacing.xxl,
    },
    title: {
        fontSize: typography.sizes.xxl,
        fontWeight: typography.weights.bold,
        color: colors.text.primary,
        marginBottom: spacing.sm,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: typography.sizes.md,
        color: colors.text.secondary,
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: spacing.lg,
    },
    buttonContainer: {
        width: '100%',
        paddingHorizontal: spacing.xl,
        position: 'absolute',
        bottom: 60,
    },
    button: {
        width: '100%',
        height: 56,
    }
});
