
import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { Text } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import SavedScreen from '../screens/SavedScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,

          tabBarActiveTintColor: '#3978F6',
          tabBarInactiveTintColor: '#8493A8',

          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#E1E8F2',
            borderTopWidth: 1,
            height: 65,
            paddingTop: 7,
            paddingBottom: 8,
          },

          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '700',
          },

          tabBarIcon: ({ color }) => {
            let icon = '⌂';

            if (route.name === 'Salvos') {
              icon = '☆';
            }

            if (route.name === 'Perfil') {
              icon = '☺';
            }

            return (
              <Text style={{ fontSize: 23, color }}>
                {icon}
              </Text>
            );
          },
        })}
      >
        <Tab.Screen
          name="Início"
          component={HomeScreen}
        />

        <Tab.Screen
          name="Salvos"
          component={SavedScreen}
        />

        <Tab.Screen
          name="Perfil"
          component={ProfileScreen}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
