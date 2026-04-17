// src/navigation/RootNavigator.tsx

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { useAuth } from '../context/AuthContext';

// Screens
import { LoginScreen } from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { InputDataScreen } from '../screens/InputDataScreen';
import { EligibilityResultScreen } from '../screens/EligibilityResultScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { NearbyMapScreen } from '../screens/NearbyMapScreen';
import { FoodDetailScreen } from '../screens/FoodDetailScreen';
import { QRCodeScreen } from '../screens/QRCodeScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { ChatScreen } from '../screens/ChatScreen';

import { colors } from '../utils/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Auth Stack
const AuthStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background }
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
};

// Onboarding Stack (after login, before home)
const OnboardingStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background }
      }}
    >
      <Stack.Screen name="InputData" component={InputDataScreen} />
      <Stack.Screen name="EligibilityResult" component={EligibilityResultScreen} />
    </Stack.Navigator>
  );
};

// Home Stack (main app)
const HomeStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background }
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="NearbyMap" component={NearbyMapScreen} />
      <Stack.Screen name="FoodDetail" component={FoodDetailScreen} />
      <Stack.Screen name="QRCode" component={QRCodeScreen} />
      <Stack.Screen name="InputData" component={InputDataScreen} />
      <Stack.Screen name="EligibilityResult" component={EligibilityResultScreen} />
    </Stack.Navigator>
  );
};

// App Tab Navigator
const AppTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          paddingBottom: 8
        }
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>🏠</Text>
          )
        }}
      />
      <Tab.Screen
        name="NearbyTab"
        component={NearbyMapScreen}
        options={{
          tabBarLabel: 'Nearby',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>📍</Text>
          )
        }}
      />
      <Tab.Screen
        name="HistoryTab"
        component={HistoryScreen}
        options={{
          tabBarLabel: 'History',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>📋</Text>
          )
        }}
      />
      <Tab.Screen
        name="ChatTab"
        component={ChatScreen}
        options={{
          tabBarLabel: 'Chat',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>💬</Text>
          )
        }}
      />
    </Tab.Navigator>
  );
};

// Root Navigator
const RootNavigator = () => {
  const { isSignedIn, isLoading, user } = useAuth();

  if (isLoading) {
    return null; // Splash screen could go here
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background }
        }}
      >
        {isSignedIn ? (
          <>
            {!user?.onboardingComplete ? (
              <Stack.Screen
                name="Onboarding"
                component={OnboardingStackNavigator}
                options={{ animation: 'none' }}
              />
            ) : null}
            <Stack.Screen
              name="AppTabs"
              component={AppTabNavigator}
              options={{ animation: 'none' }}
            />
          </>
        ) : (
          <Stack.Screen
            name="Auth"
            component={AuthStackNavigator}
            options={{ animation: 'none' }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
