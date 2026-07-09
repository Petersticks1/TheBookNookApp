import { Tabs } from 'expo-router';
import { useColorScheme } from 'react-native';
import { colors } from '@/theme';
import { useAppSelector } from '@/redux/hooks';
import { CartBadge } from '@/components/common';
import { Text } from 'react-native';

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
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>🏠</Text>,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>🔍</Text>,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Cart',
          tabBarIcon: ({ color }) => (
            <>
              <Text style={{ color, fontSize: 20 }}>🛒</Text>
              <CartBadge count={cartCount} />
            </>
          ),
        }}
      />
    </Tabs>
  );
}
