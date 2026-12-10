import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { CartProvider, useCart } from './AppContext';
import ShopTab from './ShopTab';
import CartTab from './CartTab';

const Tab = createBottomTabNavigator();

const icon = (emoji) => () => <Text style={{ fontSize: 20 }}>{emoji}</Text>;

// Separate component so it can read the cart for the badge.
function Tabs() {
  const { count } = useCart();

  return (
    <Tab.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        tabBarActiveTintColor: '#2563eb',
      }}
    >
      <Tab.Screen name="Shop" component={ShopTab} options={{ tabBarIcon: icon('🛍️') }} />
      <Tab.Screen
        name="Cart"
        component={CartTab}
        options={{ tabBarIcon: icon('🛒'), tabBarBadge: count || undefined }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Tabs />
      </NavigationContainer>
    </CartProvider>
  );
}
