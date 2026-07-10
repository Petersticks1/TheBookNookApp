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

export default function WelcomeScreen() {
    const { colors } = useTheme();
    const styles = React.useMemo(() => getStyles(colors), [colors]);
    const router = useRouter();

    // Animation values
    const bookOpenValue = useSharedValue(0);
    const fadeAppearsValue = useSharedValue(0);

    useEffect(() => {
        // Wait for the navigation transition and layout to finish before starting animations
        const timeout = setTimeout(() => {
            requestAnimationFrame(() => {
                // Start book opening animation after a small delay
                bookOpenValue.value = withDelay(
                    300,
                    withTiming(1, { duration: 1200, easing: Easing.bezier(0.25, 0.1, 0.25, 1) })
                );

                // Fade in the content and button
                fadeAppearsValue.value = withDelay(
                    1000,
                    withTiming(1, { duration: 800 })
                );
            });
        }, 400);

        return () => clearTimeout(timeout);
    }, []);

    const frontCoverStyle = useAnimatedStyle(() => {
        // Rotate from 0 to -160 degrees
        const rotateY = `${bookOpenValue.value * -160}deg`;
        return {
            transform: [
                { perspective: 1000 },
                { rotateY }
            ],
            transformOrigin: 'left',
        };
    });

    const contentStyle = useAnimatedStyle(() => {
        return {
            opacity: fadeAppearsValue.value,
            transform: [{ translateY: 20 * (1 - fadeAppearsValue.value) }]
        };
    });

    const handleStart = async () => {
        await setHasLaunched();
        router.replace('/(tabs)');
    };

    return (
        <View style={styles.container}>
            <View style={styles.bookContainer}>
                {/* Back cover and pages (revealed when opened) */}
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

            <Animated.View style={[styles.textContainer, contentStyle]}>
                <Text style={styles.title}>Welcome to Book Nook</Text>
                <Text style={styles.subtitle}>
                    Your personal bookstore. Browse top titles, search for your favorites, and checkout with ease.
                </Text>
            </Animated.View>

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
