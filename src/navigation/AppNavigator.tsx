/**
 * Main app navigation
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';

// Import screens (will be created)
import HomeScreen from '../screens/HomeScreen';
import CreateProfileScreen from '../screens/CreateProfileScreen';
import SongLibraryScreen from '../screens/SongLibraryScreen';
import SongDetailScreen from '../screens/SongDetailScreen';
import PracticeScreen from '../screens/PracticeScreen';
import ResultsScreen from '../screens/ResultsScreen';
import ProgressScreen from '../screens/ProgressScreen';
import SettingsScreen from '../screens/SettingsScreen';
import LearningPlanScreen from '../screens/LearningPlanScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#6B46C1',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Karaoke Hero' }}
        />
        <Stack.Screen
          name="CreateProfile"
          component={CreateProfileScreen}
          options={{ title: 'Create Profile' }}
        />
        <Stack.Screen
          name="SongLibrary"
          component={SongLibraryScreen}
          options={{ title: 'Song Library' }}
        />
        <Stack.Screen
          name="SongDetail"
          component={SongDetailScreen}
          options={{ title: 'Song Details' }}
        />
        <Stack.Screen
          name="Practice"
          component={PracticeScreen}
          options={{ title: 'Practice', headerShown: false }}
        />
        <Stack.Screen
          name="Results"
          component={ResultsScreen}
          options={{ title: 'Practice Results' }}
        />
        <Stack.Screen
          name="Progress"
          component={ProgressScreen}
          options={{ title: 'Your Progress' }}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: 'Settings' }}
        />
        <Stack.Screen
          name="LearningPlan"
          component={LearningPlanScreen}
          options={{ title: 'Learning Plan' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
