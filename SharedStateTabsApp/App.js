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
        headerShown: false,
        tabBarActiveTintColor: '#168568',
        tabBarInactiveTintColor: '#98A2B3',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '800',
          marginBottom: 5,
        },
        tabBarStyle: {
          height: 68,
          paddingTop: 9,
          paddingBottom: 8,
          backgroundColor: '#FFFFFF',
          borderTopColor: '#EDF0F4',
          elevation: 12,
        },
      }}
    >
      <Tab.Screen
        name="Shop"
        component={ShopTab}
        options={{
          tabBarLabel: 'Discover',
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 21, opacity: focused ? 1 : 0.6 }}>
              🏪
            </Text>
          ),
        }}
      />

      <Tab.Screen
        name="Cart"
        component={CartTab}
        options={{
          tabBarLabel: 'My Cart',
          tabBarBadge: count > 0 ? count : undefined,
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 21, opacity: focused ? 1 : 0.6 }}>
              🛒
            </Text>
          ),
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
