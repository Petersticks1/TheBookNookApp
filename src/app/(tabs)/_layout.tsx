import { Tabs } from 'expo-router';
import { useAppSelector } from '@/redux/hooks';
import { CartBadge } from '@/components/common';
import { Text, TouchableOpacity } from 'react-native';
import { Iconify } from 'react-native-iconify';
import { useTheme } from '@/context/ThemeContext';

/**
 * Main Tab Layout Wrapper
 * Sets up the bottom tab bar navigation for Home, Search, and Cart screens.
 * Injects global theme variables into the tab bar style.
 */
export default function TabLayout() {
  const { theme, colors, toggleTheme } = useTheme();
  
  // Calculate total cart items dynamically for the tab badge
  const cartItems = useAppSelector(state => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  /**
   * Header component containing the theme toggle switch.
   */
  const headerRight = () => (
    <TouchableOpacity onPress={toggleTheme} style={{ marginRight: 15 }}>
      <Iconify 
        icon={theme === 'dark' ? "mdi:weather-sunny" : "mdi:weather-night"} 
        color={colors.text.primary} 
        size={24} 
      />
    </TouchableOpacity>
  );

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text.primary,
        headerShown: true,
        headerRight,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Iconify icon="mdi:home" color={color} size={size || 24} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ color, size }) => <Iconify icon="mdi:magnify" color={color} size={size || 24} />,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Cart',
          tabBarIcon: ({ color, size }) => (
            <>
              <Iconify icon="mdi:cart" color={color} size={size || 24} />
              <CartBadge count={cartCount} />
            </>
          ),
        }}
      />
    </Tabs>
  );
}
