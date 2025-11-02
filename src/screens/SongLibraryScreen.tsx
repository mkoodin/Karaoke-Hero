/**
 * Song Library Screen - Browse and search songs
 */
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSongStore } from '../stores/songStore';
import { SongPack } from '../types';
import Card from '../components/Card';

type SongLibraryScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'SongLibrary'>;

interface Props {
  navigation: SongLibraryScreenNavigationProp;
}

export default function SongLibraryScreen({ navigation }: Props) {
  const { songPacks, searchQuery, setSearchQuery, getFilteredSongs } = useSongStore();
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const filteredSongs = getFilteredSongs();

  const handleSearch = (text: string) => {
    setLocalSearch(text);
    setSearchQuery(text);
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search songs or artists..."
          value={localSearch}
          onChangeText={handleSearch}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      <ScrollView style={styles.songList} contentContainerStyle={styles.songListContent}>
        {filteredSongs.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              {searchQuery ? 'No songs found' : 'No songs in library'}
            </Text>
            <Text style={styles.emptySubtext}>
              {searchQuery ? 'Try a different search' : 'Import song packs to get started'}
            </Text>
          </View>
        ) : (
          filteredSongs.map((song) => (
            <SongCard key={song.id} song={song} onPress={() => navigation.navigate('SongDetail', { song })} />
          ))
        )}
      </ScrollView>
    </View>
  );
}

// SongCard component
interface SongCardProps {
  song: SongPack;
  onPress: () => void;
}

function SongCard({ song, onPress }: SongCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={styles.songCard}>
        <View style={styles.songInfo}>
          <Text style={styles.songTitle}>{song.title}</Text>
          <Text style={styles.songArtist}>{song.artist}</Text>
          <View style={styles.songMeta}>
            <Text style={styles.metaText}>{song.performanceType}</Text>
            {song.bpm && <Text style={styles.metaText}>• {song.bpm} BPM</Text>}
            {song.key && <Text style={styles.metaText}>• {song.key}</Text>}
          </View>
        </View>
        <View style={styles.songBadge}>
          <Text style={styles.badgeText}>{song.sections.length} sections</Text>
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
  searchContainer: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#2D3748',
    backgroundColor: '#F7FAFC',
  },
  songList: {
    flex: 1,
  },
  songListContent: {
    padding: 16,
  },
  songCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  songInfo: {
    flex: 1,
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
  songMeta: {
    flexDirection: 'row',
    gap: 8,
  },
  metaText: {
    fontSize: 12,
    color: '#A0AEC0',
  },
  songBadge: {
    backgroundColor: '#E6FFFA',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    color: '#319795',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#718096',
  },
});
