import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import ProductDetailsScreen from '@view/screens/ProductDetailsScreen';
import ProductListScreen from '@view/screens/ProductListScreen';

// Types
import { ShopStackParamList } from './types';

const Stack = createNativeStackNavigator<ShopStackParamList>();

const RootNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
      <Stack.Screen name="ProductList" component={ProductListScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default RootNavigator;
