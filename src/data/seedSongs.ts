/**
 * Seed song packs
 * Note: This is a structure example only. No copyrighted lyrics or audio included.
 * Users should import their own song packs with proper licensing.
 */
import { SongPack } from '../types';

/**
 * Example song pack structure for "Bring Me to Life" by Evanescence
 * This demonstrates the format but does not include actual lyrics or audio files.
 * Users must provide their own licensed content.
 */
export const bringMeToLifePack: SongPack = {
  id: 'bring-me-to-life-evanescence',
  title: 'Bring Me to Life',
  artist: 'Evanescence',
  bpm: 95,
  key: 'E minor',
  timeSignature: '4/4',
  performanceType: 'DUET',

  // Song structure with timestamps (approximate)
  sections: [
    {
      id: 'intro',
      name: 'Intro',
      startMs: 0,
      endMs: 45000, // 0:45
      defaultOwner: 'A',
    },
    {
      id: 'verse1',
      name: 'Verse 1',
      startMs: 45000,
      endMs: 75000, // 1:15
      defaultOwner: 'A',
    },
    {
      id: 'chorus1',
      name: 'Chorus 1',
      startMs: 75000,
      endMs: 105000, // 1:45
      defaultOwner: 'DUET',
    },
    {
      id: 'verse2',
      name: 'Verse 2',
      startMs: 105000,
      endMs: 135000, // 2:15
      defaultOwner: 'A',
    },
    {
      id: 'chorus2',
      name: 'Chorus 2',
      startMs: 135000,
      endMs: 165000, // 2:45
      defaultOwner: 'DUET',
    },
    {
      id: 'bridge',
      name: 'Bridge',
      startMs: 165000,
      endMs: 210000, // 3:30
      defaultOwner: 'B',
    },
    {
      id: 'chorus3',
      name: 'Chorus 3 (Final)',
      startMs: 210000,
      endMs: 240000, // 4:00
      defaultOwner: 'DUET',
    },
    {
      id: 'outro',
      name: 'Outro',
      startMs: 240000,
      endMs: 267000, // 4:27
      defaultOwner: 'A',
    },
  ],

  // Part definitions
  // lineId corresponds to lyric lines in the LRC file
  parts: [
    // Intro - Part A (Amy Lee)
    { lineId: 'line_1', owner: 'A', timestampMs: 45000 },

    // Verse 1 - Part A
    { lineId: 'line_2', owner: 'A', timestampMs: 45500, targetPitchHz: 329.63 }, // E4
    { lineId: 'line_3', owner: 'A', timestampMs: 50000, targetPitchHz: 293.66 }, // D4
    { lineId: 'line_4', owner: 'A', timestampMs: 55000, targetPitchHz: 329.63 }, // E4
    { lineId: 'line_5', owner: 'A', timestampMs: 60000, targetPitchHz: 369.99 }, // F#4
    { lineId: 'line_6', owner: 'A', timestampMs: 65000, targetPitchHz: 329.63 }, // E4
    { lineId: 'line_7', owner: 'A', timestampMs: 70000, targetPitchHz: 293.66 }, // D4

    // Chorus 1 - Duet
    { lineId: 'line_8', owner: 'A', timestampMs: 75000, targetPitchHz: 493.88 }, // B4
    { lineId: 'line_9', owner: 'B', timestampMs: 80000, targetPitchHz: 196.00 }, // G3
    { lineId: 'line_10', owner: 'A', timestampMs: 85000, targetPitchHz: 523.25 }, // C5
    { lineId: 'line_11', owner: 'B', timestampMs: 90000, targetPitchHz: 220.00 }, // A3
    { lineId: 'line_12', owner: 'A', timestampMs: 95000, targetPitchHz: 493.88 }, // B4
    { lineId: 'line_13', owner: 'B', timestampMs: 100000, targetPitchHz: 196.00 }, // G3

    // Continue pattern for other sections...
  ],

  resources: {
    // Paths to resource files (must be provided by user)
    lyricsLrcPath: undefined, // User provides: './lyrics/bring-me-to-life.lrc'
    backingTrackPath: undefined, // User provides: './audio/bring-me-to-life-backing.mp3'
    coverImagePath: undefined, // User provides: './images/bring-me-to-life-cover.jpg'
  },
};

/**
 * Demo song pack with minimal data for testing
 */
export const demoSongPack: SongPack = {
  id: 'demo-song-test',
  title: 'Demo Practice Song',
  artist: 'Karaoke Hero',
  bpm: 120,
  key: 'C major',
  timeSignature: '4/4',
  performanceType: 'DUET',

  sections: [
    {
      id: 'verse',
      name: 'Verse',
      startMs: 0,
      endMs: 30000,
      defaultOwner: 'A',
    },
    {
      id: 'chorus',
      name: 'Chorus',
      startMs: 30000,
      endMs: 60000,
      defaultOwner: 'DUET',
    },
  ],

  parts: [
    { lineId: 'demo_1', owner: 'A', timestampMs: 0, targetPitchHz: 261.63 }, // C4
    { lineId: 'demo_2', owner: 'A', timestampMs: 5000, targetPitchHz: 293.66 }, // D4
    { lineId: 'demo_3', owner: 'A', timestampMs: 10000, targetPitchHz: 329.63 }, // E4
    { lineId: 'demo_4', owner: 'B', timestampMs: 30000, targetPitchHz: 196.00 }, // G3
    { lineId: 'demo_5', owner: 'A', timestampMs: 35000, targetPitchHz: 329.63 }, // E4
    { lineId: 'demo_6', owner: 'B', timestampMs: 40000, targetPitchHz: 220.00 }, // A3
  ],

  resources: {
    lyricsLrcPath: undefined,
    backingTrackPath: undefined,
    coverImagePath: undefined,
  },
};

/**
 * Get all seed song packs
 */
export const getAllSeedSongs = (): SongPack[] => {
  return [
    demoSongPack,
    // bringMeToLifePack can be enabled once user provides resources
  ];
};
