import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CartProvider, useCart } from './AppContext';
import ShopTab from './ShopTab';
import CartTab from './CartTab';

const Tab = createBottomTabNavigator();

function Tabs() {
  const { count } = useCart();

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#102A43' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '800' },
        tabBarActiveTintColor: '#087F5B',
        tabBarInactiveTintColor: '#8293A5',
        tabBarStyle: {
          height: 68,
          paddingTop: 8,
          paddingBottom: 8,
        },
      }}
    >
      <Tab.Screen
        name="Shop"
        component={ShopTab}
        options={{
          title: 'Everyday Market',
          tabBarIcon: () => <Text>🛍️</Text>,
        }}
      />

      <Tab.Screen
        name="Cart"
        component={CartTab}
        options={{
          title: 'Shopping Cart',
          tabBarBadge: count || undefined,
          tabBarIcon: () => <Text>🛒</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <CartProvider>
        <NavigationContainer>
          <Tabs />
        </NavigationContainer>
      </CartProvider>
    </SafeAreaProvider>
  );
}
