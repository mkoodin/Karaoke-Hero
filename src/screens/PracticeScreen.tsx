/**
 * Practice Screen - Real-time singing practice with feedback
 */
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { usePracticeStore } from '../stores/practiceStore';
import { useProgressStore } from '../stores/progressStore';
import { useProfileStore } from '../stores/profileStore';
import { audioService } from '../services/audioService';
import { analyzePracticeSession } from '../services/scoringService';
import { AudioFrame } from '../types';
import Button from '../components/Button';
import PitchVisualizer from '../components/PitchVisualizer';

type PracticeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Practice'>;
type PracticeScreenRouteProp = RouteProp<RootStackParamList, 'Practice'>;

interface Props {
  navigation: PracticeScreenNavigationProp;
  route: PracticeScreenRouteProp;
}

export default function PracticeScreen({ navigation, route }: Props) {
  const { song, section } = route.params;
  const { startPractice, stopPractice, addAudioFrame, audioFrames, isRecording } = usePracticeStore();
  const { updateProgress, updateStreak } = useProgressStore();
  const { activeProfile } = useProfileStore();

  const [currentFrame, setCurrentFrame] = useState<AudioFrame>({
    timestamp: 0,
    pitchHz: 0,
    rms: 0,
    confidence: 0,
  });

  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize audio service
  useEffect(() => {
    const init = async () => {
      const success = await audioService.initialize();
      if (!success) {
        Alert.alert('Error', 'Could not initialize audio. Please check microphone permissions.');
      }
      setIsInitialized(success);
    };

    init();

    return () => {
      audioService.cleanup();
    };
  }, []);

  const handleStartPractice = async () => {
    if (!activeProfile) {
      Alert.alert('Error', 'Please select a profile first');
      return;
    }

    // Start practice session
    startPractice(song.id, section.id, activeProfile.partId);

    // Start audio recording and analysis
    const success = await audioService.startRecording((frame) => {
      setCurrentFrame(frame);
      addAudioFrame(frame);
    });

    if (!success) {
      Alert.alert('Error', 'Could not start recording');
      stopPractice({
        intonationScore: 0,
        timingScore: 0,
        breathScore: 0,
        dictionScore: 0,
        dynamicsScore: 0,
        overall: 0,
        tips: ['Recording failed'],
      });
    }
  };

  const handleStopPractice = async () => {
    // Stop audio recording
    await audioService.stopRecording();

    // Analyze the session
    const analysis = analyzePracticeSession(audioFrames, section);

    // Stop practice and save
    stopPractice(analysis);

    // Update progress
    if (activeProfile) {
      updateProgress(song.id, activeProfile.partId, section.id, analysis.overall);
      updateStreak(song.id, activeProfile.partId);
    }

    // Navigate to results
    Alert.alert(
      'Practice Complete!',
      `Overall Score: ${analysis.overall}%\n\nView detailed results?`,
      [
        {
          text: 'Back to Song',
          onPress: () => navigation.goBack(),
        },
        {
          text: 'View Results',
          onPress: () => {
            // In a full implementation, pass the take ID
            navigation.navigate('Progress');
          },
        },
      ]
    );
  };

  // Find target pitch for current time (simplified)
  const getCurrentTargetPitch = (): number | undefined => {
    // In a full implementation, this would look up the current lyric line
    // and return its target pitch based on elapsed time
    const partLines = song.parts.filter((p) => p.owner === activeProfile?.partId);
    return partLines.length > 0 ? partLines[0].targetPitchHz : undefined;
  };

  const targetPitch = getCurrentTargetPitch();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.songTitle}>{song.title}</Text>
          <Text style={styles.sectionName}>{section.name}</Text>
        </View>
      </View>

      {/* Real-time feedback */}
      {isRecording && (
        <View style={styles.feedbackContainer}>
          <PitchVisualizer
            currentPitchHz={currentFrame.pitchHz}
            targetPitchHz={targetPitch}
            confidence={currentFrame.confidence}
          />

          {/* Breath support indicator */}
          <View style={styles.breathRing}>
            <Text style={styles.breathLabel}>Breath Support</Text>
            <View style={styles.breathBar}>
              <View
                style={[
                  styles.breathFill,
                  {
                    width: `${Math.min(100, currentFrame.rms * 200)}%`,
                    backgroundColor: currentFrame.rms > 0.2 ? '#48BB78' : '#F56565',
                  },
                ]}
              />
            </View>
          </View>

          {/* Recording indicator */}
          <View style={styles.recordingIndicator}>
            <View style={styles.recordingDot} />
            <Text style={styles.recordingText}>Recording...</Text>
          </View>
        </View>
      )}

      {/* Practice instructions */}
      {!isRecording && (
        <View style={styles.instructionsContainer}>
          <Text style={styles.instructionsTitle}>Ready to Practice</Text>
          <Text style={styles.instructionsText}>
            Press Start to begin recording your practice session.
          </Text>
          <Text style={styles.instructionsText}>
            You'll see real-time feedback on your pitch, timing, and breath support.
          </Text>

          {!isInitialized && (
            <Text style={styles.warningText}>
              ⚠️ Microphone not initialized. Check permissions.
            </Text>
          )}
        </View>
      )}

      {/* Control buttons */}
      <View style={styles.controls}>
        {!isRecording ? (
          <Button
            title="Start Practice"
            onPress={handleStartPractice}
            disabled={!isInitialized}
            style={styles.controlButton}
          />
        ) : (
          <Button
            title="Stop & Analyze"
            onPress={handleStopPractice}
            variant="secondary"
            style={styles.controlButton}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A202C',
  },
  header: {
    padding: 16,
    paddingTop: 48,
    backgroundColor: '#2D3748',
  },
  backButton: {
    marginBottom: 12,
  },
  backText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  headerInfo: {
    alignItems: 'center',
  },
  songTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  sectionName: {
    fontSize: 16,
    color: '#A0AEC0',
  },
  feedbackContainer: {
    flex: 1,
    padding: 20,
  },
  breathRing: {
    backgroundColor: '#2D3748',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
  },
  breathLabel: {
    fontSize: 14,
    color: '#A0AEC0',
    marginBottom: 8,
  },
  breathBar: {
    height: 12,
    backgroundColor: '#1A202C',
    borderRadius: 6,
    overflow: 'hidden',
  },
  breathFill: {
    height: '100%',
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  recordingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#F56565',
    marginRight: 8,
  },
  recordingText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  instructionsContainer: {
    flex: 1,
    padding: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  instructionsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  instructionsText: {
    fontSize: 16,
    color: '#A0AEC0',
    textAlign: 'center',
    marginVertical: 8,
    lineHeight: 24,
  },
  warningText: {
    fontSize: 14,
    color: '#F56565',
    marginTop: 16,
    textAlign: 'center',
  },
  controls: {
    padding: 20,
    backgroundColor: '#2D3748',
  },
  controlButton: {
    width: '100%',
  },
});
