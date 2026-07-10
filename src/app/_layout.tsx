// @@iconify-code-gen
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';
import { Provider } from 'react-redux';
import { store } from '@/redux/store';
import { AppThemeProvider, useTheme } from '@/context/ThemeContext';
import { useEffect } from 'react';

// Prevent splash screen from autohiding until root layout is fully mounted
SplashScreen.preventAutoHideAsync();

/**
 * Internal Navigator layout that consumes the custom ThemeContext.
 * Injects our design system's variables directly into React Navigation's native elements.
 */
function RootLayoutNav() {
  const { theme, colors } = useTheme();

  // Map our custom theme colors onto React Navigation's expected theme structure
  const customTheme = {
    ...(theme === 'dark' ? DarkTheme : DefaultTheme),
    colors: {
      ...(theme === 'dark' ? DarkTheme.colors : DefaultTheme.colors),
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text.primary,
      border: colors.border,
      notification: colors.error,
    },
  };

  return (
    <ThemeProvider value={customTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(entry)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="book/[id]" options={{ presentation: 'card', title: 'Book Details' }} />
        <Stack.Screen name="checkout" options={{ title: 'Checkout' }} />
      </Stack>
    </ThemeProvider>
  );
}

/**
 * Root Application Layout
 * Wraps the entire application in global providers (Redux and Theme Context).
 */
export default function RootLayout() {
  useEffect(() => {
    // Hide the splash screen once all providers are set up
    SplashScreen.hideAsync();
  }, []);

  return (
    <Provider store={store}>
      <AppThemeProvider>
        <RootLayoutNav />
      </AppThemeProvider>
    </Provider>
  );
}
