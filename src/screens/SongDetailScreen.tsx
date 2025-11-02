/**
 * Song Detail Screen - View song structure and select practice sections
 */
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { Section } from '../types';
import { useProgressStore } from '../stores/progressStore';
import { useProfileStore } from '../stores/profileStore';
import Button from '../components/Button';
import Card from '../components/Card';
import { formatTime } from '../utils/lrcParser';

type SongDetailScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'SongDetail'>;
type SongDetailScreenRouteProp = RouteProp<RootStackParamList, 'SongDetail'>;

interface Props {
  navigation: SongDetailScreenNavigationProp;
  route: SongDetailScreenRouteProp;
}

export default function SongDetailScreen({ navigation, route }: Props) {
  const { song } = route.params;
  const { getProgressForSong } = useProgressStore();
  const { activeProfile } = useProfileStore();

  const progress = activeProfile
    ? getProgressForSong(song.id, activeProfile.partId)
    : undefined;

  const handlePracticeSection = (section: Section) => {
    navigation.navigate('Practice', { song, section });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card>
        <Text style={styles.title}>{song.title}</Text>
        <Text style={styles.artist}>{song.artist}</Text>

        <View style={styles.metaContainer}>
          {song.performanceType && (
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Type:</Text>
              <Text style={styles.metaValue}>{song.performanceType}</Text>
            </View>
          )}
          {song.bpm && (
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>BPM:</Text>
              <Text style={styles.metaValue}>{song.bpm}</Text>
            </View>
          )}
          {song.key && (
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Key:</Text>
              <Text style={styles.metaValue}>{song.key}</Text>
            </View>
          )}
          {song.timeSignature && (
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Time:</Text>
              <Text style={styles.metaValue}>{song.timeSignature}</Text>
            </View>
          )}
        </View>
      </Card>

      <View style={styles.sectionsContainer}>
        <Text style={styles.sectionTitle}>Practice Sections</Text>

        {song.sections.map((section) => {
          const mastery = progress?.sectionMastery[section.id] || 0;
          return (
            <SectionCard
              key={section.id}
              section={section}
              mastery={mastery}
              onPress={() => handlePracticeSection(section)}
            />
          );
        })}
      </View>

      <View style={styles.footer}>
        <Button
          title="View Full Progress"
          onPress={() => navigation.navigate('Progress')}
          variant="outline"
        />
      </View>
    </ScrollView>
  );
}

// SectionCard component
interface SectionCardProps {
  section: Section;
  mastery: number;
  onPress: () => void;
}

function SectionCard({ section, mastery, onPress }: SectionCardProps) {
  const duration = (section.endMs - section.startMs) / 1000;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={styles.sectionCard}>
        <View style={styles.sectionInfo}>
          <Text style={styles.sectionName}>{section.name}</Text>
          <Text style={styles.sectionMeta}>
            {formatTime(section.startMs)} - {formatTime(section.endMs)} • {duration}s
          </Text>
          <Text style={styles.sectionOwner}>Part: {section.defaultOwner}</Text>
        </View>

        <View style={styles.masteryContainer}>
          {mastery > 0 ? (
            <>
              <View style={styles.masteryBar}>
                <View style={[styles.masteryFill, { width: `${mastery}%` }]} />
              </View>
              <Text style={styles.masteryText}>{Math.round(mastery)}%</Text>
            </>
          ) : (
            <Text style={styles.notPracticedText}>Not practiced</Text>
          )}
        </View>
      </Card>
    </TouchableOpacity>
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
    marginBottom: 8,
  },
  artist: {
    fontSize: 18,
    color: '#718096',
    marginBottom: 16,
  },
  metaContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    gap: 4,
  },
  metaLabel: {
    fontSize: 14,
    color: '#718096',
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
  },
  sectionsContainer: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 12,
  },
  sectionCard: {
    marginVertical: 6,
  },
  sectionInfo: {
    marginBottom: 12,
  },
  sectionName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 4,
  },
  sectionMeta: {
    fontSize: 12,
    color: '#718096',
    marginBottom: 4,
  },
  sectionOwner: {
    fontSize: 12,
    color: '#6B46C1',
    fontWeight: '600',
  },
  masteryContainer: {
    alignItems: 'flex-start',
  },
  masteryBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 4,
  },
  masteryFill: {
    height: '100%',
    backgroundColor: '#48BB78',
  },
  masteryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#48BB78',
  },
  notPracticedText: {
    fontSize: 12,
    color: '#A0AEC0',
    fontStyle: 'italic',
  },
  footer: {
    marginTop: 24,
    marginBottom: 40,
  },
});
