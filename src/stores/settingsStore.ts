/**
 * Settings store - manages app settings
 */
import { create } from 'zustand';
import { AppSettings } from '../types';
import { getStorageItem, setStorageItem } from '../utils/storage';

const STORAGE_KEY = 'appSettings';

const DEFAULT_SETTINGS: AppSettings = {
  micGain: 0.75,
  visualMetronome: true,
  hapticFeedback: true,
  darkMode: false,
};

interface SettingsState extends AppSettings {
  // Actions
  loadSettings: () => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
  resetSettings: () => void;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  ...DEFAULT_SETTINGS,

  loadSettings: () => {
    const savedSettings = getStorageItem<AppSettings>(STORAGE_KEY);
    if (savedSettings) {
      set(savedSettings);
    }
  },

  updateSettings: (updates) => {
    const newSettings = { ...get(), ...updates };
    set(newSettings);

    // Save only the settings properties
    const settingsToSave: AppSettings = {
      micGain: newSettings.micGain,
      visualMetronome: newSettings.visualMetronome,
      hapticFeedback: newSettings.hapticFeedback,
      darkMode: newSettings.darkMode,
    };
    setStorageItem(STORAGE_KEY, settingsToSave);
  },

  resetSettings: () => {
    set(DEFAULT_SETTINGS);
    setStorageItem(STORAGE_KEY, DEFAULT_SETTINGS);
  },
}));
