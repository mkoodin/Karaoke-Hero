/**
 * Navigation types for React Navigation
 */
import { SongPack, Section } from '../types';

export type RootStackParamList = {
  Home: undefined;
  CreateProfile: undefined;
  SongLibrary: undefined;
  SongDetail: { song: SongPack };
  Practice: { song: SongPack; section: Section };
  Results: { takeId: string };
  Progress: undefined;
  Settings: undefined;
  LearningPlan: undefined;
};
