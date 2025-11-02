/**
 * Profile store - manages user profiles for Partner A and Partner B
 */
import { create } from 'zustand';
import { Profile } from '../types';
import { getStorageItem, setStorageItem } from '../utils/storage';

const STORAGE_KEY = 'profiles';

interface ProfileState {
  profiles: Profile[];
  activeProfile: Profile | null;

  // Actions
  loadProfiles: () => void;
  createProfile: (profile: Omit<Profile, 'id' | 'createdAt'>) => void;
  updateProfile: (id: string, updates: Partial<Profile>) => void;
  deleteProfile: (id: string) => void;
  setActiveProfile: (profile: Profile | null) => void;
  getProfileByPartId: (partId: string) => Profile | undefined;
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  profiles: [],
  activeProfile: null,

  loadProfiles: () => {
    const savedProfiles = getStorageItem<Profile[]>(STORAGE_KEY);
    if (savedProfiles) {
      set({ profiles: savedProfiles });
    }
  },

  createProfile: (profileData) => {
    const newProfile: Profile = {
      ...profileData,
      id: `profile_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    };

    const updatedProfiles = [...get().profiles, newProfile];
    set({ profiles: updatedProfiles });
    setStorageItem(STORAGE_KEY, updatedProfiles);
  },

  updateProfile: (id, updates) => {
    const updatedProfiles = get().profiles.map((profile) =>
      profile.id === id ? { ...profile, ...updates } : profile
    );
    set({ profiles: updatedProfiles });
    setStorageItem(STORAGE_KEY, updatedProfiles);

    // Update active profile if it's the one being updated
    if (get().activeProfile?.id === id) {
      const updated = updatedProfiles.find((p) => p.id === id);
      if (updated) {
        set({ activeProfile: updated });
      }
    }
  },

  deleteProfile: (id) => {
    const updatedProfiles = get().profiles.filter((profile) => profile.id !== id);
    set({ profiles: updatedProfiles });
    setStorageItem(STORAGE_KEY, updatedProfiles);

    // Clear active profile if it's the one being deleted
    if (get().activeProfile?.id === id) {
      set({ activeProfile: null });
    }
  },

  setActiveProfile: (profile) => {
    set({ activeProfile: profile });
  },

  getProfileByPartId: (partId) => {
    return get().profiles.find((p) => p.partId === partId);
  },
}));
