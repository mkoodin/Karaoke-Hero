# Karaoke Hero - Your Personal Singing Coach 🎤

A cross-platform React Native app for learning and practicing singing with real-time feedback. Perfect for learning duets and solo songs with personalized coaching on pitch, timing, breath support, and technique.

## Features

- **Dual Profile Support**: Create profiles for Partner A and Partner B for duet practice
- **Real-Time Feedback**: Live pitch detection, timing analysis, and breath support monitoring
- **Comprehensive Scoring**: Get detailed scores on intonation, timing, breath, diction, and dynamics
- **Progress Tracking**: Monitor section mastery, practice streaks, and personal bests
- **Learning Plans**: Choose from Standard (6 weeks), Accelerated (3 weeks), or Gentle (8 weeks) practice schedules
- **Practice Drills**: Guided warmup exercises including breath control, lip trills, and vowel shaping
- **Song Pack System**: Modular, importable song library supporting any solo or duet song

## Tech Stack

- **Frontend**: React Native with Expo, TypeScript
- **Navigation**: React Navigation (Native Stack)
- **State Management**: Zustand
- **Storage**: react-native-mmkv (local persistence)
- **Audio**: expo-av (microphone capture and recording)
- **Charts**: react-native-svg (custom visualizations)
- **Pitch Detection**: Custom autocorrelation algorithm (YIN-inspired)

## Prerequisites

- Node.js 18+ and npm
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator, or Expo Go app on your phone

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Karaoke-Hero
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   expo start
   ```

4. **Run on your device**
   - **iOS**: Press `i` to open iOS simulator (Mac only)
   - **Android**: Press `a` to open Android emulator
   - **Physical device**: Scan QR code with Expo Go app

## Project Structure

```
Karaoke-Hero/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── ScoreCircle.tsx
│   │   └── PitchVisualizer.tsx
│   ├── screens/           # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── CreateProfileScreen.tsx
│   │   ├── SongLibraryScreen.tsx
│   │   ├── SongDetailScreen.tsx
│   │   ├── PracticeScreen.tsx
│   │   ├── ResultsScreen.tsx
│   │   ├── ProgressScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   └── LearningPlanScreen.tsx
│   ├── navigation/        # Navigation setup
│   │   ├── AppNavigator.tsx
│   │   └── types.ts
│   ├── stores/            # Zustand state stores
│   │   ├── profileStore.ts
│   │   ├── songStore.ts
│   │   ├── practiceStore.ts
│   │   ├── progressStore.ts
│   │   └── settingsStore.ts
│   ├── services/          # Core services
│   │   ├── audioService.ts
│   │   └── scoringService.ts
│   ├── utils/             # Utility functions
│   │   ├── storage.ts
│   │   └── lrcParser.ts
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts
│   └── data/              # Seed data
│       └── seedSongs.ts
├── App.tsx                # App entry point
├── package.json
└── README.md
```

## Usage

### 1. Create Profiles

On first launch:
1. Create a profile for **Partner A** (higher vocals, e.g., Amy Lee part)
2. Create a profile for **Partner B** (lower vocals, e.g., Paul McCoy part)
3. Set your vocal range and preferred key transpose (±2 semitones)

### 2. Browse Song Library

- Search for songs by title or artist
- View song details, sections, and structure
- See your progress on each section

### 3. Practice Sessions

1. Select a song and section to practice
2. Press "Start Practice" to begin recording
3. Sing along and watch real-time feedback:
   - **Pitch visualizer**: Shows your current pitch vs target
   - **Breath support indicator**: Monitors volume consistency
   - **Recording indicator**: Shows session is being recorded
4. Press "Stop & Analyze" when finished
5. View detailed scores and coaching tips

### 4. Track Progress

- View overall statistics (sessions, practice time, streaks)
- Monitor section mastery percentages
- Track personal bests for each song
- Visualize progress with heatmaps and charts

### 5. Learning Plans

Choose a practice schedule:
- **Standard Plan**: 6 weeks, 20 min/day, 5 days/week
- **Accelerated Plan**: 3 weeks, 30 min/day, 6 days/week
- **Gentle Plan**: 8 weeks, 15 min/day, 5 days/week

## Creating Song Packs

Song packs are JSON files that define song structure, sections, and vocal parts. This allows the app to be completely song-agnostic.

### Song Pack Schema

```typescript
interface SongPack {
  id: string;                    // Unique identifier
  title: string;                 // Song title
  artist: string;                // Artist name
  bpm?: number;                  // Beats per minute
  key?: string;                  // Musical key (e.g., "E minor")
  timeSignature?: string;        // Time signature (e.g., "4/4")
  performanceType: 'SOLO' | 'DUET';
  sections: Section[];           // Song sections with timestamps
  parts: PartDefinition[];       // Lyric lines with parts and target pitches
  resources: {
    lyricsLrcPath?: string;      // Path to LRC lyrics file
    backingTrackPath?: string;   // Path to karaoke/backing track
    coverImagePath?: string;     // Path to cover image
  };
}
```

### Example Song Pack

```json
{
  "id": "my-song-pack",
  "title": "My Song",
  "artist": "Artist Name",
  "bpm": 120,
  "key": "C major",
  "timeSignature": "4/4",
  "performanceType": "DUET",
  "sections": [
    {
      "id": "verse1",
      "name": "Verse 1",
      "startMs": 0,
      "endMs": 30000,
      "defaultOwner": "A"
    },
    {
      "id": "chorus1",
      "name": "Chorus 1",
      "startMs": 30000,
      "endMs": 60000,
      "defaultOwner": "DUET"
    }
  ],
  "parts": [
    {
      "lineId": "line1",
      "owner": "A",
      "timestampMs": 0,
      "targetPitchHz": 261.63
    },
    {
      "lineId": "line2",
      "owner": "B",
      "timestampMs": 5000,
      "targetPitchHz": 196.00
    }
  ],
  "resources": {
    "lyricsLrcPath": "./lyrics/my-song.lrc",
    "backingTrackPath": "./audio/my-song-backing.mp3",
    "coverImagePath": "./images/my-song-cover.jpg"
  }
}
```

### Creating LRC Lyrics Files

LRC files contain timestamped lyrics. Format:

```
[ti:Song Title]
[ar:Artist Name]
[al:Album Name]

[00:12.00]First line of lyrics
[00:17.45]Second line of lyrics
[00:23.10]Third line of lyrics
```

Timestamps format: `[mm:ss.xx]` where:
- `mm` = minutes
- `ss` = seconds
- `xx` = centiseconds

### Importing Song Packs

1. Create your song pack JSON file
2. Place it in the app's data directory
3. The app will automatically load it on next launch

**Note**: Do not include copyrighted lyrics or audio files in song packs without proper licensing. The app is designed to work with user-provided content only.

## Scoring System

The app analyzes five key metrics:

| Metric | Weight | Description |
|--------|--------|-------------|
| **Intonation** | 40% | Pitch accuracy vs target or pitch stability |
| **Timing** | 30% | Note onset accuracy (±120ms ideal) |
| **Breath Support** | 15% | RMS volume consistency (<6dB variation) |
| **Diction** | 10% | Consonant clarity (3-8kHz spectral analysis) |
| **Dynamics** | 5% | Volume control and expression |

### Coaching Tips

The app provides contextual feedback like:
- "Support drops mid-phrase—try slower exhale"
- "Entry late by 220ms—practice with metronome"
- "Pitch accuracy needs improvement—try practicing with a drone note"
- "Good breath support—work on maintaining consistency through long phrases"

## Audio Permissions

The app requires microphone access for pitch detection and recording. You'll be prompted to grant permissions on first use.

**iOS**: Settings > Privacy > Microphone > Karaoke Hero
**Android**: Settings > Apps > Karaoke Hero > Permissions > Microphone

## Best Practices

### Practice Tips
- **Warm up first**: Always do 5-10 minutes of warmup exercises
- **Best practice times**: Late morning (10-11am) or late afternoon (4-6pm) when voice is naturally warmed
- **Stay hydrated**: Drink water before and during practice
- **Focus on sections**: Practice one section at a time rather than the whole song
- **Take breaks**: Rest if you feel vocal strain—rest is crucial for vocal health

### Vocal Health
- Never force your voice or strain
- If something hurts, stop immediately
- Build stamina gradually over weeks
- Get adequate sleep for vocal recovery
- Avoid screaming or whispering when not practicing

## Troubleshooting

### Microphone not working
- Check app permissions in device settings
- Restart the app
- Try unplugging and re-plugging headphones (if using)

### Pitch detection inaccurate
- Ensure you're in a quiet environment
- Adjust microphone gain in Settings
- Sing louder and more clearly
- Check that background noise is minimal

### App crashes on startup
- Clear app data and restart
- Reinstall the app
- Check for iOS/Android system updates

## Development

### Running Tests
```bash
npm test
```

### Building for Production

**iOS**:
```bash
expo build:ios
```

**Android**:
```bash
expo build:android
```

### Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Inspired by singing coach methodologies and vocal pedagogy
- Pitch detection algorithm based on YIN algorithm research
- Built with love for singers learning duets and solo performances

## Support

For issues, questions, or feature requests, please open an issue on GitHub.

---

**Happy Singing! 🎵**
