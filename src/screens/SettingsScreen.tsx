/**
 * Settings Screen - App configuration
 */
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSettingsStore } from '../stores/settingsStore';
import Card from '../components/Card';
import Button from '../components/Button';

type SettingsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Settings'>;

interface Props {
  navigation: SettingsScreenNavigationProp;
}

export default function SettingsScreen({ navigation }: Props) {
  const {
    micGain,
    visualMetronome,
    hapticFeedback,
    darkMode,
    updateSettings,
    resetSettings,
  } = useSettingsStore();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Settings</Text>

      <Card>
        <Text style={styles.sectionTitle}>Audio</Text>

        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Microphone Gain</Text>
          <Text style={styles.settingValue}>{Math.round(micGain * 100)}%</Text>
        </View>
        <Text style={styles.helperText}>Adjust microphone sensitivity for pitch detection</Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Practice Mode</Text>

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>Visual Metronome</Text>
            <Text style={styles.helperText}>Show visual timing cues during practice</Text>
          </View>
          <Switch
            value={visualMetronome}
            onValueChange={(value) => updateSettings({ visualMetronome: value })}
            trackColor={{ false: '#CBD5E0', true: '#9F7AEA' }}
            thumbColor={visualMetronome ? '#6B46C1' : '#E2E8F0'}
          />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>Haptic Feedback</Text>
            <Text style={styles.helperText}>Vibrate on beat and feedback events</Text>
          </View>
          <Switch
            value={hapticFeedback}
            onValueChange={(value) => updateSettings({ hapticFeedback: value })}
            trackColor={{ false: '#CBD5E0', true: '#9F7AEA' }}
            thumbColor={hapticFeedback ? '#6B46C1' : '#E2E8F0'}
          />
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Appearance</Text>

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>Dark Mode</Text>
            <Text style={styles.helperText}>Use dark theme for the app</Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={(value) => updateSettings({ darkMode: value })}
            trackColor={{ false: '#CBD5E0', true: '#9F7AEA' }}
            thumbColor={darkMode ? '#6B46C1' : '#E2E8F0'}
          />
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.aboutText}>Karaoke Hero v1.0.0</Text>
        <Text style={styles.aboutText}>Your Personal Singing Coach</Text>
        <Text style={styles.aboutSubtext}>
          Practice duets and solo songs with real-time feedback on pitch, timing, and technique.
        </Text>
      </Card>

      <Button
        title="Reset to Defaults"
        onPress={resetSettings}
        variant="outline"
        style={styles.resetButton}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFC',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 16,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    color: '#2D3748',
    marginBottom: 4,
  },
  settingValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B46C1',
  },
  helperText: {
    fontSize: 12,
    color: '#718096',
    lineHeight: 16,
  },
  aboutText: {
    fontSize: 14,
    color: '#2D3748',
    marginVertical: 4,
  },
  aboutSubtext: {
    fontSize: 12,
    color: '#718096',
    marginTop: 8,
    lineHeight: 18,
  },
  resetButton: {
    marginTop: 16,
    marginBottom: 40,
  },
});
