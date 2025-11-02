/**
 * Song store - manages song packs library
 */
import { create } from 'zustand';
import { SongPack } from '../types';
import { getStorageItem, setStorageItem } from '../utils/storage';

const STORAGE_KEY = 'songPacks';

interface SongState {
  songPacks: SongPack[];
  selectedSong: SongPack | null;
  searchQuery: string;

  // Actions
  loadSongs: () => void;
  addSongPack: (songPack: SongPack) => void;
  removeSongPack: (id: string) => void;
  setSelectedSong: (song: SongPack | null) => void;
  setSearchQuery: (query: string) => void;
  getFilteredSongs: () => SongPack[];
  getSongById: (id: string) => SongPack | undefined;
  importSongPack: (songPackJson: string) => boolean;
  exportSongPack: (id: string) => string | null;
}

export const useSongStore = create<SongState>((set, get) => ({
  songPacks: [],
  selectedSong: null,
  searchQuery: '',

  loadSongs: () => {
    const savedSongs = getStorageItem<SongPack[]>(STORAGE_KEY);
    if (savedSongs) {
      set({ songPacks: savedSongs });
    }
  },

  addSongPack: (songPack) => {
    const updatedSongs = [...get().songPacks, songPack];
    set({ songPacks: updatedSongs });
    setStorageItem(STORAGE_KEY, updatedSongs);
  },

  removeSongPack: (id) => {
    const updatedSongs = get().songPacks.filter((song) => song.id !== id);
    set({ songPacks: updatedSongs });
    setStorageItem(STORAGE_KEY, updatedSongs);

    // Clear selected song if it's the one being deleted
    if (get().selectedSong?.id === id) {
      set({ selectedSong: null });
    }
  },

  setSelectedSong: (song) => {
    set({ selectedSong: song });
  },

  setSearchQuery: (query) => {
    set({ searchQuery: query });
  },

  getFilteredSongs: () => {
    const { songPacks, searchQuery } = get();
    if (!searchQuery.trim()) {
      return songPacks;
    }

    const query = searchQuery.toLowerCase();
    return songPacks.filter(
      (song) =>
        song.title.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query)
    );
  },

  getSongById: (id) => {
    return get().songPacks.find((song) => song.id === id);
  },

  importSongPack: (songPackJson) => {
    try {
      const songPack = JSON.parse(songPackJson) as SongPack;

      // Validate song pack structure
      if (!songPack.id || !songPack.title || !songPack.artist) {
        console.error('Invalid song pack structure');
        return false;
      }

      // Check if song already exists
      const exists = get().songPacks.some((s) => s.id === songPack.id);
      if (exists) {
        console.error('Song pack already exists');
        return false;
      }

      get().addSongPack(songPack);
      return true;
    } catch (error) {
      console.error('Error importing song pack:', error);
      return false;
    }
  },

  exportSongPack: (id) => {
    const song = get().getSongById(id);
    if (!song) {
      return null;
    }

    try {
      return JSON.stringify(song, null, 2);
    } catch (error) {
      console.error('Error exporting song pack:', error);
      return null;
    }
  },
}));
