
import React from 'react';

import { StatusBar } from 'expo-status-bar';
import { PaperProvider, MD3LightTheme } from 'react-native-paper';

import AppNavigator from './src/navigation/AppNavigator';

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#3978F6',
    secondary: '#635BDB',
    background: '#F1F5FB',
    surface: '#FFFFFF',
    onSurface: '#172B4D',
  },
};

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <StatusBar style="dark" />
      <AppNavigator />
    </PaperProvider>
  );
}
