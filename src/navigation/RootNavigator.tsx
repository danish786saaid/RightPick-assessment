import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { TongueAnalysisScreen } from '../screens/TongueAnalysisScreen';
import { SpeechPronunciationScreen } from '../screens/SpeechPronunciationScreen';
import { colors } from '../theme/colors';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    primary: colors.primary,
    border: colors.border,
  },
};

/**
 * App navigation — dark clinical theme, in-frame headers.
 */
export function RootNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="TongueAnalysis" component={TongueAnalysisScreen} />
        <Stack.Screen
          name="SpeechPronunciation"
          component={SpeechPronunciationScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
