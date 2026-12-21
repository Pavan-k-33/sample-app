import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

// Screens
import ProductDetailsScreen from '@view/screens/ProductDetailsScreen';
import ProductListScreen from '@view/screens/ProductListScreen';
import BagScreen from '@view/screens/BagScreen';
import AccountScreen from '@view/screens/AccountScreen';

// Types
import { ShopStackParamList, TabParamList } from './types';

// Theme
import { colors } from '@theme';

const Stack = createNativeStackNavigator<ShopStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const ShopStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
    <Stack.Screen name="ProductList" component={ProductListScreen} />
    <Stack.Screen name="Bag" component={BagScreen} />
  </Stack.Navigator>
);

const RootNavigator = () => (
  <NavigationContainer>
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
      }}
    >
      <Tab.Screen
        name="Shop"
        component={ShopStack}
        options={{
          tabBarIcon: ({ color, size }) => <MaterialIcons name="storefront" color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={{
          title: 'My Account',
          tabBarIcon: ({ color, size }) => <MaterialIcons name="person-outline" color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  </NavigationContainer>
);

export default RootNavigator;
