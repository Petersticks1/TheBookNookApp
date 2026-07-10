import { Tabs } from 'expo-router';
import { useColorScheme } from 'react-native';
import { colors } from '@/constants/theme';
import { useAppSelector } from '@/redux/hooks';
import { CartBadge } from '@/components/common';
import { Text } from 'react-native';
import { Iconify } from 'react-native-iconify';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const cartItems = useAppSelector(state => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        headerShown: true,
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
