
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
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
        headerStyle: { backgroundColor: '#101B2D' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '800' },
        tabBarActiveTintColor: '#176B5B',
        tabBarInactiveTintColor: '#8793A5',
        tabBarStyle: {
          height: 70,
          paddingTop: 8,
          paddingBottom: 9,
        },
      }}
    >
      <Tab.Screen
        name="Shop"
        component={ShopTab}
        options={{
          title: 'Market',
          tabBarIcon: () => <Text>🛍️</Text>,
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartTab}
        options={{
          title: 'My Cart',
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
