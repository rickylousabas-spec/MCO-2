import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { CartProvider } from './AppContext';
import ShopTab from './ShopTab';
import CartTab from './CartTab';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerTitleAlign: 'center',
            tabBarActiveTintColor: '#2563eb',
          }}
        >
          <Tab.Screen name="Shop" component={ShopTab} />
          <Tab.Screen name="Cart" component={CartTab} />
        </Tab.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
