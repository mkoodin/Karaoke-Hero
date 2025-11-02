/**
 * Real-time pitch visualizer component
 */
import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Svg, { Line, Circle } from 'react-native-svg';

interface PitchVisualizerProps {
  currentPitchHz: number;
  targetPitchHz?: number;
  confidence: number;
}

const SCREEN_WIDTH = Dimensions.get('window').width;
const VISUALIZER_HEIGHT = 150;
const MIN_PITCH = 80; // Hz
const MAX_PITCH = 800; // Hz

export default function PitchVisualizer({ currentPitchHz, targetPitchHz, confidence }: PitchVisualizerProps) {
  // Convert Hz to Y position
  const hzToY = (hz: number): number => {
    if (hz < MIN_PITCH || hz > MAX_PITCH) return VISUALIZER_HEIGHT / 2;
    const normalized = (hz - MIN_PITCH) / (MAX_PITCH - MIN_PITCH);
    return VISUALIZER_HEIGHT - normalized * VISUALIZER_HEIGHT;
  };

  const currentY = hzToY(currentPitchHz);
  const targetY = targetPitchHz ? hzToY(targetPitchHz) : null;

  // Get pitch name from Hz
  const getPitchName = (hz: number): string => {
    if (hz < MIN_PITCH) return '';
    const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const c0 = 16.35;
    const halfSteps = Math.round(12 * Math.log2(hz / c0));
    const octave = Math.floor(halfSteps / 12);
    const note = noteNames[halfSteps % 12];
    return `${note}${octave}`;
  };

  // Calculate cents offset if target exists
  const getCentsOffset = (): number => {
    if (!targetPitchHz || currentPitchHz < MIN_PITCH) return 0;
    return Math.round(1200 * Math.log2(currentPitchHz / targetPitchHz));
  };

  const centsOffset = getCentsOffset();
  const isInTune = Math.abs(centsOffset) < 20;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.pitchText}>{getPitchName(currentPitchHz)}</Text>
        <Text style={styles.hzText}>{currentPitchHz > MIN_PITCH ? `${currentPitchHz.toFixed(1)} Hz` : '--'}</Text>
        {targetPitchHz && (
          <Text style={[styles.centsText, isInTune && styles.centsInTune]}>
            {centsOffset > 0 ? '+' : ''}
            {centsOffset} cents
          </Text>
        )}
      </View>

      <Svg width={SCREEN_WIDTH - 40} height={VISUALIZER_HEIGHT} style={styles.svg}>
        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map((position, index) => (
          <Line
            key={index}
            x1={0}
            y1={VISUALIZER_HEIGHT * position}
            x2={SCREEN_WIDTH - 40}
            y2={VISUALIZER_HEIGHT * position}
            stroke="#E2E8F0"
            strokeWidth="1"
            strokeDasharray="5,5"
          />
        ))}

        {/* Center line */}
        <Line
          x1={0}
          y1={VISUALIZER_HEIGHT / 2}
          x2={SCREEN_WIDTH - 40}
          y2={VISUALIZER_HEIGHT / 2}
          stroke="#CBD5E0"
          strokeWidth="2"
        />

        {/* Target pitch line */}
        {targetY !== null && (
          <Line
            x1={0}
            y1={targetY}
            x2={SCREEN_WIDTH - 40}
            y2={targetY}
            stroke="#48BB78"
            strokeWidth="3"
            opacity={0.6}
          />
        )}

        {/* Current pitch indicator */}
        {currentPitchHz > MIN_PITCH && confidence > 0.5 && (
          <Circle
            cx={SCREEN_WIDTH / 2 - 20}
            cy={currentY}
            r={8}
            fill={isInTune ? '#48BB78' : '#4299E1'}
            opacity={confidence}
          />
        )}
      </Svg>

      {/* Confidence indicator */}
      <View style={styles.confidenceBar}>
        <Text style={styles.confidenceLabel}>Signal</Text>
        <View style={styles.confidenceTrack}>
          <View style={[styles.confidenceFill, { width: `${confidence * 100}%` }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  pitchText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  hzText: {
    fontSize: 16,
    color: '#718096',
  },
  centsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F56565',
  },
  centsInTune: {
    color: '#48BB78',
  },
  svg: {
    marginVertical: 8,
  },
  confidenceBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  confidenceLabel: {
    fontSize: 12,
    color: '#718096',
    marginRight: 8,
    width: 50,
  },
  confidenceTrack: {
    flex: 1,
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  confidenceFill: {
    height: '100%',
    backgroundColor: '#4299E1',
  },
});
