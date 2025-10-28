import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { EventoNavigator } from './src/navigator/EventoNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <EventoNavigator />
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
