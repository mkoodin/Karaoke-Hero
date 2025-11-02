/**
 * Home Screen - Main entry point
 * Displays partner selection and navigation options
 */
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useProfileStore } from '../stores/profileStore';
import { useSongStore } from '../stores/songStore';
import { useProgressStore } from '../stores/progressStore';
import { useSettingsStore } from '../stores/settingsStore';
import { getAllSeedSongs } from '../data/seedSongs';
import Button from '../components/Button';
import Card from '../components/Card';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

export default function HomeScreen({ navigation }: Props) {
  const { profiles, loadProfiles, setActiveProfile } = useProfileStore();
  const { songPacks, loadSongs, addSongPack } = useSongStore();
  const { loadProgress } = useProgressStore();
  const { loadSettings } = useSettingsStore();

  // Initialize app data on mount
  useEffect(() => {
    loadProfiles();
    loadSongs();
    loadProgress();
    loadSettings();

    // Load seed songs if library is empty
    if (songPacks.length === 0) {
      const seedSongs = getAllSeedSongs();
      seedSongs.forEach((song) => addSongPack(song));
    }
  }, []);

  const partnerA = profiles.find((p) => p.partId === 'A');
  const partnerB = profiles.find((p) => p.partId === 'B');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Karaoke Hero</Text>
        <Text style={styles.subtitle}>Your Personal Singing Coach</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Choose Your Partner</Text>

        <Card style={styles.profileCard}>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => {
              if (partnerA) {
                setActiveProfile(partnerA);
                navigation.navigate('SongLibrary');
              } else {
                navigation.navigate('CreateProfile');
              }
            }}
          >
            <View style={styles.profileInfo}>
              <Text style={styles.partLabel}>Partner A</Text>
              <Text style={styles.partSubtitle}>Amy Lee Part</Text>
              {partnerA && <Text style={styles.profileName}>{partnerA.name}</Text>}
              {!partnerA && <Text style={styles.createText}>+ Create Profile</Text>}
            </View>
          </TouchableOpacity>
        </Card>

        <Card style={styles.profileCard}>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => {
              if (partnerB) {
                setActiveProfile(partnerB);
                navigation.navigate('SongLibrary');
              } else {
                navigation.navigate('CreateProfile');
              }
            }}
          >
            <View style={styles.profileInfo}>
              <Text style={styles.partLabel}>Partner B</Text>
              <Text style={styles.partSubtitle}>Paul McCoy Part</Text>
              {partnerB && <Text style={styles.profileName}>{partnerB.name}</Text>}
              {!partnerB && <Text style={styles.createText}>+ Create Profile</Text>}
            </View>
          </TouchableOpacity>
        </Card>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <Button
          title="Browse Song Library"
          onPress={() => navigation.navigate('SongLibrary')}
          style={styles.actionButton}
        />
        <Button
          title="View Progress"
          onPress={() => navigation.navigate('Progress')}
          variant="secondary"
          style={styles.actionButton}
        />
        <Button
          title="Learning Plan"
          onPress={() => navigation.navigate('LearningPlan')}
          variant="secondary"
          style={styles.actionButton}
        />
        <Button
          title="Settings"
          onPress={() => navigation.navigate('Settings')}
          variant="outline"
          style={styles.actionButton}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {songPacks.length} {songPacks.length === 1 ? 'song' : 'songs'} in library
        </Text>
      </View>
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
  header: {
    alignItems: 'center',
    marginVertical: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#6B46C1',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#718096',
  },
  section: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 12,
  },
  profileCard: {
    marginVertical: 8,
  },
  profileButton: {
    paddingVertical: 8,
  },
  profileInfo: {
    alignItems: 'center',
  },
  partLabel: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6B46C1',
  },
  partSubtitle: {
    fontSize: 14,
    color: '#718096',
    marginTop: 4,
  },
  profileName: {
    fontSize: 18,
    color: '#2D3748',
    marginTop: 8,
    fontWeight: '600',
  },
  createText: {
    fontSize: 16,
    color: '#4299E1',
    marginTop: 8,
  },
  actionButton: {
    marginVertical: 6,
  },
  footer: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 40,
  },
  footerText: {
    fontSize: 14,
    color: '#A0AEC0',
  },
});
