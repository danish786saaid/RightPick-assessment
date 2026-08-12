import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { TongueAnalysisScreen } from '../screens/TongueAnalysisScreen';
import { SpeechPronunciationScreen } from '../screens/SpeechPronunciationScreen';
import { colors } from '../theme/colors';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * App navigation shell.
 * Keep routes thin — screens own feature logic and ML hooks.
 */
export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.primaryDark,
          headerTitleStyle: { fontWeight: '700', color: colors.text },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="TongueAnalysis"
          component={TongueAnalysisScreen}
          options={{ title: 'Tongue Analysis' }}
        />
        <Stack.Screen
          name="SpeechPronunciation"
          component={SpeechPronunciationScreen}
          options={{ title: 'Speech Test' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
