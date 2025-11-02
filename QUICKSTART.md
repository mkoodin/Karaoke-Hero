# Quick Start Guide

Get Karaoke Hero up and running in 5 minutes!

## Prerequisites Check

```bash
# Check Node.js version (need 18+)
node --version

# Check npm
npm --version

# Install Expo CLI globally (if not already)
npm install -g expo-cli
```

## Installation & Setup

```bash
# 1. Navigate to project directory
cd Karaoke-Hero

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

## Running the App

Once `npm start` runs, you'll see a QR code and options:

### Option 1: Physical Device (Recommended for Audio)
1. Install **Expo Go** app on your phone
   - iOS: App Store
   - Android: Google Play Store
2. Scan the QR code with your camera (iOS) or Expo Go app (Android)
3. Grant microphone permissions when prompted

### Option 2: iOS Simulator (Mac only)
```bash
# Press 'i' in the terminal or click "Run on iOS Simulator"
```
Note: Simulator doesn't support microphone, so audio features won't work

### Option 3: Android Emulator
```bash
# Press 'a' in the terminal or click "Run on Android Emulator"
```
Note: Emulator may have limited audio support

## First Launch Walkthrough

### Step 1: Create Profiles (2 min)
1. Tap **Partner A** to create first profile
   - Enter name (e.g., "Sarah")
   - Select "Partner A" (higher vocals)
   - Choose vocal range (Female/Male/Other)
   - Set key transpose if needed (0 is fine for now)
   - Tap "Create Profile"

2. Tap **Partner B** to create second profile
   - Enter name (e.g., "Mike")
   - Select "Partner B" (lower vocals)
   - Choose vocal range
   - Tap "Create Profile"

### Step 2: Browse Songs (1 min)
1. Tap **"Browse Song Library"** from home screen
2. You'll see a demo song pre-loaded
3. Tap on the demo song to view details

### Step 3: Practice Your First Section (2 min)
1. In song details, tap any section to practice
2. Grant microphone permission when prompted
3. Tap **"Start Practice"**
4. Sing into your device microphone
5. Watch real-time pitch and breath feedback
6. Tap **"Stop & Analyze"** when done
7. View your scores and coaching tips!

### Step 4: Check Your Progress
1. Go back to home
2. Tap **"View Progress"**
3. See your practice statistics and section mastery

## Understanding the Scores

Your performance is rated on 5 metrics:

| Score | Meaning |
|-------|---------|
| 90-100 | Excellent - Performance quality |
| 75-89  | Good - Minor improvements needed |
| 60-74  | Decent - Practice specific areas |
| <60    | Needs work - Focus on fundamentals |

**Score Breakdown:**
- **Intonation (40%)**: Pitch accuracy
- **Timing (30%)**: Rhythm accuracy
- **Breath (15%)**: Volume consistency
- **Diction (10%)**: Clarity
- **Dynamics (5%)**: Expression

## Pro Tips for Best Results

### Audio Setup
- Use headphones with inline mic for best pitch detection
- Practice in a quiet room
- Speak/sing clearly and at normal volume
- Don't cover the microphone

### Practice Strategy
1. Start with **Learning Plan** screen to set goals
2. Do warmup drills before each session
3. Practice same section 2-3 times to improve
4. Focus on one weakness at a time
5. Take breaks every 20 minutes

### Microphone Troubleshooting
If pitch detection isn't working:
1. Check microphone permissions in device settings
2. Restart the app
3. Try singing louder
4. Move to quieter environment
5. Adjust mic gain in Settings

## Next Steps

### Import Your Own Songs
See the main README.md for how to create song packs

### Adjust Settings
Tap **Settings** from home to:
- Adjust microphone gain
- Toggle visual metronome
- Enable/disable haptic feedback
- Switch to dark mode

### Choose a Learning Plan
Tap **Learning Plan** from home to:
- Select practice schedule (3, 6, or 8 weeks)
- View recommended drills
- Read practice tips

## Common Issues

**Q: App won't start**
```bash
# Clear cache and restart
rm -rf node_modules
npm install
npm start -- --clear
```

**Q: Microphone not detected**
- Check Settings > Privacy > Microphone permissions
- Restart the app
- Try unplugging/replugging headphones

**Q: Pitch detection seems off**
- Adjust mic gain in Settings (try 60-80%)
- Ensure you're singing clearly
- Reduce background noise
- Try with headphones

**Q: No songs in library**
- Songs should auto-load on first launch
- Try restarting the app
- Check for JavaScript errors in terminal

## Development Commands

```bash
# Start dev server
npm start

# Start with cache cleared
npm start -- --clear

# Check for TypeScript errors
npx tsc --noEmit

# View logs
# Logs appear in terminal where you ran `npm start`
```

## Getting Help

- 📖 Read full documentation: [README.md](README.md)
- 🐛 Report issues: GitHub Issues
- 💡 Feature requests: GitHub Issues

---

**Ready to sing? Let's go! 🎤**
