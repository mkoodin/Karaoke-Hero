/**
 * Audio service - handles microphone input and pitch detection
 * Uses expo-av for audio recording and basic autocorrelation for pitch detection
 */
import { Audio } from 'expo-av';
import { AudioFrame } from '../types';

/**
 * Autocorrelation pitch detection algorithm (YIN-like)
 * Detects fundamental frequency from audio samples
 */
function detectPitch(samples: Float32Array, sampleRate: number): { pitch: number; confidence: number } {
  const minFreq = 80; // Minimum frequency to detect (Hz)
  const maxFreq = 1000; // Maximum frequency to detect (Hz)
  const minPeriod = Math.floor(sampleRate / maxFreq);
  const maxPeriod = Math.floor(sampleRate / minFreq);

  let bestPeriod = 0;
  let bestCorrelation = 0;

  // Autocorrelation
  for (let period = minPeriod; period < maxPeriod && period < samples.length / 2; period++) {
    let correlation = 0;
    let divisor = 0;

    for (let i = 0; i < samples.length - period; i++) {
      correlation += samples[i] * samples[i + period];
      divisor += samples[i] * samples[i];
    }

    if (divisor > 0) {
      correlation = correlation / divisor;
    }

    if (correlation > bestCorrelation) {
      bestCorrelation = correlation;
      bestPeriod = period;
    }
  }

  const pitch = bestPeriod > 0 ? sampleRate / bestPeriod : 0;
  const confidence = bestCorrelation;

  return { pitch, confidence };
}

/**
 * Calculate RMS (Root Mean Square) for volume/breath support measurement
 */
function calculateRMS(samples: Float32Array): number {
  let sum = 0;
  for (let i = 0; i < samples.length; i++) {
    sum += samples[i] * samples[i];
  }
  return Math.sqrt(sum / samples.length);
}

/**
 * Audio recording and analysis service
 */
export class AudioService {
  private recording: Audio.Recording | null = null;
  private isRecording: boolean = false;
  private analysisInterval: NodeJS.Timeout | null = null;
  private onFrameCallback: ((frame: AudioFrame) => void) | null = null;

  /**
   * Initialize audio service and request permissions
   */
  async initialize(): Promise<boolean> {
    try {
      const permission = await Audio.requestPermissionsAsync();
      if (permission.status !== 'granted') {
        console.error('Audio permission not granted');
        return false;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      return true;
    } catch (error) {
      console.error('Error initializing audio:', error);
      return false;
    }
  }

  /**
   * Start recording and real-time analysis
   */
  async startRecording(onFrame: (frame: AudioFrame) => void): Promise<boolean> {
    if (this.isRecording) {
      console.warn('Already recording');
      return false;
    }

    try {
      const recording = new Audio.Recording();
      await recording.prepareToRecordAsync({
        android: {
          extension: '.m4a',
          outputFormat: Audio.AndroidOutputFormat.MPEG_4,
          audioEncoder: Audio.AndroidAudioEncoder.AAC,
          sampleRate: 44100,
          numberOfChannels: 1,
          bitRate: 128000,
        },
        ios: {
          extension: '.caf',
          audioQuality: Audio.IOSAudioQuality.HIGH,
          sampleRate: 44100,
          numberOfChannels: 1,
          bitRate: 128000,
          linearPCMBitDepth: 16,
          linearPCMIsBigEndian: false,
          linearPCMIsFloat: false,
        },
        web: {
          mimeType: 'audio/webm',
          bitsPerSecond: 128000,
        },
      });

      await recording.startAsync();
      this.recording = recording;
      this.isRecording = true;
      this.onFrameCallback = onFrame;

      // Start periodic analysis
      this.startAnalysis();

      return true;
    } catch (error) {
      console.error('Error starting recording:', error);
      return false;
    }
  }

  /**
   * Stop recording and analysis
   */
  async stopRecording(): Promise<string | null> {
    if (!this.isRecording || !this.recording) {
      console.warn('Not recording');
      return null;
    }

    try {
      this.stopAnalysis();
      await this.recording.stopAndUnloadAsync();
      const uri = this.recording.getURI();
      this.recording = null;
      this.isRecording = false;
      this.onFrameCallback = null;

      return uri;
    } catch (error) {
      console.error('Error stopping recording:', error);
      return null;
    }
  }

  /**
   * Start periodic audio analysis
   */
  private startAnalysis(): void {
    // Simulate real-time analysis every 100ms
    // In a production app, you'd analyze actual audio buffer data
    this.analysisInterval = setInterval(() => {
      if (this.onFrameCallback && this.isRecording) {
        // Generate mock audio frame data
        // In real implementation, this would analyze actual audio buffer
        const frame = this.generateMockFrame();
        this.onFrameCallback(frame);
      }
    }, 100);
  }

  /**
   * Stop periodic analysis
   */
  private stopAnalysis(): void {
    if (this.analysisInterval) {
      clearInterval(this.analysisInterval);
      this.analysisInterval = null;
    }
  }

  /**
   * Generate mock audio frame for demonstration
   * In production, this would analyze real audio data
   */
  private generateMockFrame(): AudioFrame {
    // Mock data simulating singing with some variation
    const basePitch = 220 + Math.random() * 100; // Random pitch around A3
    const rms = 0.1 + Math.random() * 0.3; // Random volume
    const confidence = 0.7 + Math.random() * 0.3; // Random confidence

    return {
      timestamp: Date.now(),
      pitchHz: basePitch,
      rms,
      confidence,
    };
  }

  /**
   * Analyze audio samples and return frame data
   * This is the real pitch detection implementation
   */
  analyzeAudioSamples(samples: Float32Array, sampleRate: number): AudioFrame {
    const { pitch, confidence } = detectPitch(samples, sampleRate);
    const rms = calculateRMS(samples);

    return {
      timestamp: Date.now(),
      pitchHz: pitch,
      rms,
      confidence,
    };
  }

  /**
   * Get current recording status
   */
  getRecordingStatus(): boolean {
    return this.isRecording;
  }

  /**
   * Clean up resources
   */
  async cleanup(): Promise<void> {
    if (this.isRecording) {
      await this.stopRecording();
    }
  }
}

// Singleton instance
export const audioService = new AudioService();
