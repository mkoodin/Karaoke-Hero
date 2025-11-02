/**
 * Progress store - tracks learning progress and statistics
 */
import { create } from 'zustand';
import { ProgressSummary, PartId, LearningPlan, DEFAULT_LEARNING_PLANS } from '../types';
import { getStorageItem, setStorageItem } from '../utils/storage';

const STORAGE_KEY = 'progressSummaries';
const LEARNING_PLAN_KEY = 'selectedLearningPlan';

interface ProgressState {
  progressSummaries: ProgressSummary[];
  selectedLearningPlan: LearningPlan;

  // Actions
  loadProgress: () => void;
  updateProgress: (
    songPackId: string,
    partner: PartId | 'DUET',
    sectionId: string,
    score: number
  ) => void;
  getProgressForSong: (songPackId: string, partner: PartId | 'DUET') => ProgressSummary | undefined;
  updateStreak: (songPackId: string, partner: PartId | 'DUET') => void;
  updatePracticeTime: (songPackId: string, partner: PartId | 'DUET', minutes: number) => void;
  setLearningPlan: (plan: LearningPlan) => void;
  calculateOverallProgress: (songPackId: string, partner: PartId | 'DUET') => number;
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  progressSummaries: [],
  selectedLearningPlan: DEFAULT_LEARNING_PLANS[0],

  loadProgress: () => {
    const savedProgress = getStorageItem<ProgressSummary[]>(STORAGE_KEY);
    if (savedProgress) {
      set({ progressSummaries: savedProgress });
    }

    const savedPlan = getStorageItem<LearningPlan>(LEARNING_PLAN_KEY);
    if (savedPlan) {
      set({ selectedLearningPlan: savedPlan });
    }
  },

  updateProgress: (songPackId, partner, sectionId, score) => {
    const existingProgress = get().progressSummaries.find(
      (p) => p.songPackId === songPackId && p.partner === partner
    );

    let updatedProgress: ProgressSummary;

    if (existingProgress) {
      // Update existing progress
      const currentMastery = existingProgress.sectionMastery[sectionId] || 0;
      const newMastery = Math.max(currentMastery, score); // Keep best score

      updatedProgress = {
        ...existingProgress,
        sectionMastery: {
          ...existingProgress.sectionMastery,
          [sectionId]: newMastery,
        },
        personalBest: Math.max(existingProgress.personalBest, score),
        lastPracticeDate: new Date().toISOString(),
      };
    } else {
      // Create new progress entry
      updatedProgress = {
        partner,
        songPackId,
        sectionMastery: { [sectionId]: score },
        streakDays: 0,
        personalBest: score,
        totalPracticeMinutes: 0,
        lastPracticeDate: new Date().toISOString(),
      };
    }

    const updatedSummaries = existingProgress
      ? get().progressSummaries.map((p) =>
          p.songPackId === songPackId && p.partner === partner ? updatedProgress : p
        )
      : [...get().progressSummaries, updatedProgress];

    set({ progressSummaries: updatedSummaries });
    setStorageItem(STORAGE_KEY, updatedSummaries);
  },

  getProgressForSong: (songPackId, partner) => {
    return get().progressSummaries.find(
      (p) => p.songPackId === songPackId && p.partner === partner
    );
  },

  updateStreak: (songPackId, partner) => {
    const progress = get().getProgressForSong(songPackId, partner);
    if (!progress) return;

    const today = new Date().toISOString().split('T')[0];
    const lastPractice = progress.lastPracticeDate
      ? new Date(progress.lastPracticeDate).toISOString().split('T')[0]
      : null;

    let newStreak = progress.streakDays;

    if (!lastPractice) {
      newStreak = 1;
    } else if (lastPractice === today) {
      // Already practiced today, no change
      return;
    } else {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      if (lastPractice === yesterdayStr) {
        // Consecutive day
        newStreak += 1;
      } else {
        // Streak broken
        newStreak = 1;
      }
    }

    const updatedSummaries = get().progressSummaries.map((p) =>
      p.songPackId === songPackId && p.partner === partner
        ? { ...p, streakDays: newStreak, lastPracticeDate: new Date().toISOString() }
        : p
    );

    set({ progressSummaries: updatedSummaries });
    setStorageItem(STORAGE_KEY, updatedSummaries);
  },

  updatePracticeTime: (songPackId, partner, minutes) => {
    const progress = get().getProgressForSong(songPackId, partner);
    if (!progress) return;

    const updatedSummaries = get().progressSummaries.map((p) =>
      p.songPackId === songPackId && p.partner === partner
        ? { ...p, totalPracticeMinutes: p.totalPracticeMinutes + minutes }
        : p
    );

    set({ progressSummaries: updatedSummaries });
    setStorageItem(STORAGE_KEY, updatedSummaries);
  },

  setLearningPlan: (plan) => {
    set({ selectedLearningPlan: plan });
    setStorageItem(LEARNING_PLAN_KEY, plan);
  },

  calculateOverallProgress: (songPackId, partner) => {
    const progress = get().getProgressForSong(songPackId, partner);
    if (!progress) return 0;

    const masteryValues = Object.values(progress.sectionMastery);
    if (masteryValues.length === 0) return 0;

    const average = masteryValues.reduce((sum, val) => sum + val, 0) / masteryValues.length;
    return Math.round(average);
  },
}));
