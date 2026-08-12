import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LanguageProvider } from './src/i18n/LanguageContext';
import { RootNavigator } from './src/navigation/RootNavigator';

/**
 * StrokeCheck — Stroke Assessment & Speech Rehab Prototype
 *
 * Entry point. Feature screens live under `src/screens`.
 * Mock ML services (swap for real APIs) live under `src/services`.
 */
export default function App() {
  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <StatusBar style="light" />
        <RootNavigator />
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
