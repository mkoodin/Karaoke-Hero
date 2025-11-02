/**
 * Core type definitions for Karaoke Hero singing coach app
 */

export type PerformanceType = 'SOLO' | 'DUET';
export type PartId = 'A' | 'B' | 'SOLO';
export type Gender = 'MALE' | 'FEMALE' | 'OTHER';

/**
 * User profile for a partner/singer
 */
export interface Profile {
  id: string;
  name: string;
  partId: PartId;
  gender?: Gender;
  /** Comfortable low note in Hz */
  lowNoteHz?: number;
  /** Comfortable high note in Hz */
  highNoteHz?: number;
  /** Preferred key transpose in semitones (-2 to +2) */
  transposeSteps: number;
  createdAt: string;
}

/**
 * Song pack structure - modular and importable
 */
export interface SongPack {
  id: string;
  title: string;
  artist: string;
  bpm?: number;
  key?: string;
  timeSignature?: string; // e.g., "4/4"
  performanceType: PerformanceType;
  sections: Section[];
  parts: PartDefinition[];
  resources: {
    lyricsLrcPath?: string;
    backingTrackPath?: string;
    coverImagePath?: string;
  };
}

/**
 * A section of the song (verse, chorus, bridge, etc.)
 */
export interface Section {
  id: string;
  name: string; // e.g., "Verse 1", "Chorus", "Bridge"
  startMs: number;
  endMs: number;
  defaultOwner: PartId | 'DUET';
}

/**
 * Part definition - associates lyric lines with parts
 */
export interface PartDefinition {
  lineId: string;
  owner: PartId;
  /** Target pitch in Hz (optional for pitch matching scoring) */
  targetPitchHz?: number;
  /** Timestamp in ms for this line */
  timestampMs: number;
}

/**
 * A practice take/session recording
 */
export interface PracticeTake {
  id: string;
  songPackId: string;
  partner: PartId | 'DUET';
  sectionId: string;
  startedAt: string;
  durationMs: number;
  analysis: AnalysisResult;
  /** Path to recorded audio file (optional) */
  recordingPath?: string;
}

/**
 * Analysis results from a practice session
 */
export interface AnalysisResult {
  /** Pitch accuracy vs target or stability (0-100) */
  intonationScore: number;
  /** Timing accuracy (0-100) */
  timingScore: number;
  /** Breath support consistency (0-100) */
  breathScore: number;
  /** Diction/consonant clarity (0-100) */
  dictionScore: number;
  /** Dynamic control (0-100) */
  dynamicsScore: number;
  /** Overall weighted score (0-100) */
  overall: number;
  /** Coaching tips for improvement */
  tips: string[];
}

/**
 * Progress summary for a partner or duet
 */
export interface ProgressSummary {
  partner: PartId | 'DUET';
  songPackId: string;
  /** Section ID -> mastery percentage (0-100) */
  sectionMastery: Record<string, number>;
  /** Number of consecutive practice days */
  streakDays: number;
  /** Best overall score achieved */
  personalBest: number;
  /** Total practice time in minutes */
  totalPracticeMinutes: number;
  lastPracticeDate?: string;
}

/**
 * Learning plan configuration
 */
export interface LearningPlan {
  id: string;
  name: string;
  durationWeeks: number;
  minutesPerDay: number;
  daysPerWeek: number;
  description: string;
}

/**
 * Daily practice drill
 */
export interface Drill {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  type: 'BREATHING' | 'LIP_TRILL' | 'VOWEL_SHAPING' | 'HARMONY_DRONE' | 'WARMUP';
}

/**
 * Real-time audio analysis frame
 */
export interface AudioFrame {
  timestamp: number;
  /** Fundamental frequency in Hz */
  pitchHz: number;
  /** Root Mean Square (volume) */
  rms: number;
  /** Confidence level of pitch detection (0-1) */
  confidence: number;
}

/**
 * Practice mode configuration
 */
export interface PracticeMode {
  mode: 'SOLO' | 'DUET';
  selectedPart: PartId | 'BOTH';
  showPitchGuide: boolean;
  showTimingGrid: boolean;
  showBreathRing: boolean;
  showLyrics: boolean;
  playBackingTrack: boolean;
  metronomeEnabled: boolean;
}

/**
 * LRC (lyrics) file line
 */
export interface LrcLine {
  timestampMs: number;
  text: string;
}

/**
 * App settings
 */
export interface AppSettings {
  micGain: number; // 0-1
  visualMetronome: boolean;
  hapticFeedback: boolean;
  darkMode: boolean;
}

/**
 * Score weights for different metrics
 */
export const SCORE_WEIGHTS = {
  intonation: 0.4,
  timing: 0.3,
  breath: 0.15,
  diction: 0.1,
  dynamics: 0.05,
} as const;

/**
 * Default learning plans
 */
export const DEFAULT_LEARNING_PLANS: LearningPlan[] = [
  {
    id: 'standard',
    name: 'Standard Plan',
    durationWeeks: 6,
    minutesPerDay: 20,
    daysPerWeek: 5,
    description: 'Balanced 6-week learning path with consistent daily practice',
  },
  {
    id: 'accelerated',
    name: 'Accelerated Plan',
    durationWeeks: 3,
    minutesPerDay: 30,
    daysPerWeek: 6,
    description: 'Intensive 3-week program for advanced learners',
  },
  {
    id: 'gentle',
    name: 'Gentle Plan',
    durationWeeks: 8,
    minutesPerDay: 15,
    daysPerWeek: 5,
    description: 'Extended 8-week program with shorter daily sessions',
  },
];

/**
 * Default practice drills
 */
export const DEFAULT_DRILLS: Drill[] = [
  {
    id: 'breathing',
    name: 'Breath Control',
    description: 'Practice consistent breath support with sustained notes',
    durationMinutes: 5,
    type: 'BREATHING',
  },
  {
    id: 'lip-trill',
    name: 'Lip Trills',
    description: 'Warm up vocal cords with lip trills across range',
    durationMinutes: 3,
    type: 'LIP_TRILL',
  },
  {
    id: 'vowel-shaping',
    name: 'Vowel Shaping',
    description: 'Practice proper vowel formation for clarity',
    durationMinutes: 5,
    type: 'VOWEL_SHAPING',
  },
  {
    id: 'harmony-drone',
    name: 'Harmony Practice',
    description: 'Practice harmonizing with a drone note',
    durationMinutes: 5,
    type: 'HARMONY_DRONE',
  },
  {
    id: 'warmup',
    name: 'Vocal Warmup',
    description: 'General vocal warmup exercises',
    durationMinutes: 5,
    type: 'WARMUP',
  },
];
