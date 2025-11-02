/**
 * Practice store - manages active practice sessions
 */
import { create } from 'zustand';
import { PracticeTake, PracticeMode, AudioFrame, PartId } from '../types';
import { getStorageItem, setStorageItem } from '../utils/storage';

const STORAGE_KEY = 'practiceTakes';

interface PracticeState {
  // Current session
  isRecording: boolean;
  currentTake: Partial<PracticeTake> | null;
  audioFrames: AudioFrame[];
  practiceMode: PracticeMode;

  // History
  practiceTakes: PracticeTake[];

  // Actions
  loadPracticeTakes: () => void;
  startPractice: (songPackId: string, sectionId: string, partner: PartId | 'DUET') => void;
  stopPractice: (analysis: PracticeTake['analysis']) => void;
  addAudioFrame: (frame: AudioFrame) => void;
  clearAudioFrames: () => void;
  setPracticeMode: (mode: Partial<PracticeMode>) => void;
  getPracticeTakesForSong: (songPackId: string) => PracticeTake[];
  getPracticeTakesForSection: (songPackId: string, sectionId: string) => PracticeTake[];
  deletePracticeTake: (id: string) => void;
}

const DEFAULT_PRACTICE_MODE: PracticeMode = {
  mode: 'SOLO',
  selectedPart: 'A',
  showPitchGuide: true,
  showTimingGrid: true,
  showBreathRing: true,
  showLyrics: true,
  playBackingTrack: true,
  metronomeEnabled: false,
};

export const usePracticeStore = create<PracticeState>((set, get) => ({
  isRecording: false,
  currentTake: null,
  audioFrames: [],
  practiceMode: DEFAULT_PRACTICE_MODE,
  practiceTakes: [],

  loadPracticeTakes: () => {
    const savedTakes = getStorageItem<PracticeTake[]>(STORAGE_KEY);
    if (savedTakes) {
      set({ practiceTakes: savedTakes });
    }
  },

  startPractice: (songPackId, sectionId, partner) => {
    const newTake: Partial<PracticeTake> = {
      id: `take_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      songPackId,
      sectionId,
      partner,
      startedAt: new Date().toISOString(),
    };

    set({
      isRecording: true,
      currentTake: newTake,
      audioFrames: [],
    });
  },

  stopPractice: (analysis) => {
    const { currentTake, audioFrames } = get();

    if (!currentTake || !currentTake.id) {
      console.error('No active practice session');
      return;
    }

    const completedTake: PracticeTake = {
      id: currentTake.id,
      songPackId: currentTake.songPackId!,
      sectionId: currentTake.sectionId!,
      partner: currentTake.partner!,
      startedAt: currentTake.startedAt!,
      durationMs: audioFrames.length > 0
        ? audioFrames[audioFrames.length - 1].timestamp - audioFrames[0].timestamp
        : 0,
      analysis,
      recordingPath: currentTake.recordingPath,
    };

    const updatedTakes = [...get().practiceTakes, completedTake];
    set({
      isRecording: false,
      currentTake: null,
      audioFrames: [],
      practiceTakes: updatedTakes,
    });

    setStorageItem(STORAGE_KEY, updatedTakes);
  },

  addAudioFrame: (frame) => {
    set({ audioFrames: [...get().audioFrames, frame] });
  },

  clearAudioFrames: () => {
    set({ audioFrames: [] });
  },

  setPracticeMode: (mode) => {
    set({ practiceMode: { ...get().practiceMode, ...mode } });
  },

  getPracticeTakesForSong: (songPackId) => {
    return get().practiceTakes.filter((take) => take.songPackId === songPackId);
  },

  getPracticeTakesForSection: (songPackId, sectionId) => {
    return get().practiceTakes.filter(
      (take) => take.songPackId === songPackId && take.sectionId === sectionId
    );
  },

  deletePracticeTake: (id) => {
    const updatedTakes = get().practiceTakes.filter((take) => take.id !== id);
    set({ practiceTakes: updatedTakes });
    setStorageItem(STORAGE_KEY, updatedTakes);
  },
}));
