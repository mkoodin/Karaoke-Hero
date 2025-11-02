/**
 * Progress Screen - View overall progress and statistics
 */
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useProgressStore } from '../stores/progressStore';
import { useProfileStore } from '../stores/profileStore';
import { useSongStore } from '../stores/songStore';
import { usePracticeStore } from '../stores/practiceStore';
import Card from '../components/Card';
import ScoreCircle from '../components/ScoreCircle';

type ProgressScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Progress'>;

interface Props {
  navigation: ProgressScreenNavigationProp;
}

export default function ProgressScreen({ navigation }: Props) {
  const { progressSummaries, calculateOverallProgress } = useProgressStore();
  const { activeProfile, profiles } = useProfileStore();
  const { songPacks } = useSongStore();
  const { practiceTakes } = usePracticeStore();

  const currentProfile = activeProfile || profiles[0];

  if (!currentProfile) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No profile selected</Text>
      </View>
    );
  }

  // Get progress for current profile
  const profileProgress = progressSummaries.filter((p) => p.partner === currentProfile.partId);

  // Calculate total stats
  const totalPracticeMinutes = profileProgress.reduce((sum, p) => sum + p.totalPracticeMinutes, 0);
  const totalSessions = practiceTakes.filter((t) => t.partner === currentProfile.partId).length;
  const currentStreak = profileProgress.length > 0 ? Math.max(...profileProgress.map((p) => p.streakDays)) : 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Your Progress</Text>
      <Text style={styles.subtitle}>{currentProfile.name} - Part {currentProfile.partId}</Text>

      {/* Overall stats */}
      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{totalSessions}</Text>
          <Text style={styles.statLabel}>Sessions</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{totalPracticeMinutes}</Text>
          <Text style={styles.statLabel}>Minutes</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{currentStreak}</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </Card>
      </View>

      {/* Song progress */}
      <Text style={styles.sectionTitle}>Song Progress</Text>

      {profileProgress.length === 0 ? (
        <Card>
          <Text style={styles.emptyText}>No practice sessions yet</Text>
          <Text style={styles.emptySubtext}>Start practicing to see your progress!</Text>
        </Card>
      ) : (
        profileProgress.map((progress) => {
          const song = songPacks.find((s) => s.id === progress.songPackId);
          if (!song) return null;

          const overallProgress = calculateOverallProgress(song.id, currentProfile.partId);
          const masteredSections = Object.values(progress.sectionMastery).filter((m) => m >= 80).length;
          const totalSections = song.sections.length;

          return (
            <Card key={progress.songPackId} style={styles.songCard}>
              <View style={styles.songHeader}>
                <View style={styles.songInfo}>
                  <Text style={styles.songTitle}>{song.title}</Text>
                  <Text style={styles.songArtist}>{song.artist}</Text>
                  <Text style={styles.songStats}>
                    {masteredSections}/{totalSections} sections mastered
                  </Text>
                </View>
                <ScoreCircle score={overallProgress} size={80} />
              </View>

              {/* Section breakdown */}
              <View style={styles.sectionsBreakdown}>
                {song.sections.map((section) => {
                  const mastery = progress.sectionMastery[section.id] || 0;
                  return (
                    <View key={section.id} style={styles.sectionRow}>
                      <Text style={styles.sectionName}>{section.name}</Text>
                      <View style={styles.masteryBarContainer}>
                        <View style={styles.masteryBar}>
                          <View
                            style={[
                              styles.masteryFill,
                              {
                                width: `${mastery}%`,
                                backgroundColor: mastery >= 80 ? '#48BB78' : mastery >= 60 ? '#4299E1' : '#ECC94B',
                              },
                            ]}
                          />
                        </View>
                        <Text style={styles.masteryPercent}>{Math.round(mastery)}%</Text>
                      </View>
                    </View>
                  );
                })}
              </View>

              {/* Best score and practice time */}
              <View style={styles.songFooter}>
                <Text style={styles.footerText}>Best: {progress.personalBest}%</Text>
                <Text style={styles.footerText}>{progress.totalPracticeMinutes} min practiced</Text>
              </View>
            </Card>
          );
        })
      )}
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
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#718096',
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6B46C1',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#718096',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 12,
  },
  songCard: {
    marginVertical: 8,
  },
  songHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  songInfo: {
    flex: 1,
    marginRight: 16,
  },
  songTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 4,
  },
  songArtist: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 8,
  },
  songStats: {
    fontSize: 12,
    color: '#6B46C1',
    fontWeight: '600',
  },
  sectionsBreakdown: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  sectionRow: {
    marginVertical: 6,
  },
  sectionName: {
    fontSize: 14,
    color: '#2D3748',
    marginBottom: 4,
  },
  masteryBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  masteryBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  masteryFill: {
    height: '100%',
  },
  masteryPercent: {
    fontSize: 12,
    fontWeight: '600',
    color: '#718096',
    width: 40,
    textAlign: 'right',
  },
  songFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  footerText: {
    fontSize: 12,
    color: '#718096',
  },
  emptyText: {
    fontSize: 16,
    color: '#2D3748',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
  },
});
