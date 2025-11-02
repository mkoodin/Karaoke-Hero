/**
 * Scoring service - analyzes performance and generates scores with coaching tips
 */
import { AudioFrame, AnalysisResult, SCORE_WEIGHTS, Section } from '../types';

/**
 * Convert Hz to cents (for pitch comparison)
 * Cents = 1200 * log2(f1/f2)
 */
function hzToCents(hz1: number, hz2: number): number {
  if (hz1 <= 0 || hz2 <= 0) return 0;
  return 1200 * Math.log2(hz1 / hz2);
}

/**
 * Calculate pitch stability (standard deviation of cents)
 */
function calculatePitchStability(frames: AudioFrame[]): number {
  if (frames.length < 2) return 0;

  const pitches = frames.filter((f) => f.confidence > 0.5 && f.pitchHz > 80);
  if (pitches.length < 2) return 0;

  const avgPitch = pitches.reduce((sum, f) => sum + f.pitchHz, 0) / pitches.length;

  const centsDeviations = pitches.map((f) => Math.abs(hzToCents(f.pitchHz, avgPitch)));
  const avgDeviation = centsDeviations.reduce((sum, c) => sum + c, 0) / centsDeviations.length;

  // Lower deviation = better stability (within ±50 cents is excellent)
  return Math.max(0, 100 - avgDeviation);
}

/**
 * Calculate pitch accuracy vs target
 */
function calculatePitchAccuracy(frames: AudioFrame[], targetHz?: number): number {
  if (!targetHz) {
    // No target, use stability instead
    return calculatePitchStability(frames);
  }

  const validFrames = frames.filter((f) => f.confidence > 0.5 && f.pitchHz > 80);
  if (validFrames.length === 0) return 0;

  const centsOffsets = validFrames.map((f) => Math.abs(hzToCents(f.pitchHz, targetHz)));
  const avgOffset = centsOffsets.reduce((sum, c) => sum + c, 0) / centsOffsets.length;

  // Within ±20 cents = excellent, ±50 cents = good, >100 cents = poor
  if (avgOffset <= 20) return 100;
  if (avgOffset <= 50) return 90 - (avgOffset - 20);
  if (avgOffset <= 100) return 60 - ((avgOffset - 50) * 0.6);
  return Math.max(0, 30 - ((avgOffset - 100) * 0.2));
}

/**
 * Analyze intonation (pitch accuracy/stability)
 */
function analyzeIntonation(frames: AudioFrame[], targetHz?: number): { score: number; tips: string[] } {
  const score = calculatePitchAccuracy(frames, targetHz);
  const tips: string[] = [];

  if (score < 60) {
    tips.push('Pitch accuracy needs improvement—try practicing with a drone note');
  } else if (score < 80) {
    tips.push('Good pitch stability—focus on hitting target notes more accurately');
  }

  const validFrames = frames.filter((f) => f.confidence > 0.5);
  if (validFrames.length < frames.length * 0.6) {
    tips.push('Inconsistent pitch detection—ensure louder, clearer singing');
  }

  return { score, tips };
}

/**
 * Analyze timing accuracy
 * Mock implementation - in real app would compare note onsets to expected timestamps
 */
function analyzeTiming(frames: AudioFrame[], section: Section): { score: number; tips: string[] } {
  const tips: string[] = [];

  // Mock timing analysis
  // In production, this would analyze note onset times vs beat grid
  const sectionDuration = section.endMs - section.startMs;
  const expectedFrames = sectionDuration / 100; // Assuming 100ms frame rate
  const actualFrames = frames.length;

  const timingAccuracy = Math.min(100, (actualFrames / expectedFrames) * 100);

  // Simulate some timing feedback
  if (timingAccuracy < 60) {
    tips.push('Entry timing off—practice with metronome to improve rhythm');
  } else if (timingAccuracy < 80) {
    tips.push('Good timing overall—watch phrase endings for better precision');
  }

  return { score: timingAccuracy, tips };
}

/**
 * Analyze breath support consistency
 */
function analyzeBreath(frames: AudioFrame[]): { score: number; tips: string[] } {
  const tips: string[] = [];

  if (frames.length === 0) {
    return { score: 0, tips: ['No audio detected'] };
  }

  // Calculate RMS variation
  const rmsValues = frames.map((f) => f.rms);
  const avgRms = rmsValues.reduce((sum, r) => sum + r, 0) / rmsValues.length;

  // Calculate variation in dB
  const rmsDiffs = rmsValues.map((r) => {
    if (avgRms === 0 || r === 0) return 0;
    return 20 * Math.log10(r / avgRms);
  });
  const avgVariation = rmsDiffs.reduce((sum, d) => sum + Math.abs(d), 0) / rmsDiffs.length;

  // Less than 6dB variation = excellent breath support
  let score = 100;
  if (avgVariation > 6) {
    score = Math.max(0, 100 - (avgVariation - 6) * 5);
  }

  if (score < 60) {
    tips.push('Support drops mid-phrase—try slower, steadier exhale');
  } else if (score < 80) {
    tips.push('Good breath support—work on maintaining consistency through long phrases');
  }

  // Check for sudden drops
  const hasSuddenDrop = rmsDiffs.some((d) => d < -10);
  if (hasSuddenDrop) {
    tips.push('Sudden volume drops detected—maintain steady air pressure');
  }

  return { score, tips };
}

/**
 * Analyze diction (consonant clarity)
 * Mock implementation - in real app would use spectral analysis
 */
function analyzeDiction(frames: AudioFrame[]): { score: number; tips: string[] } {
  const tips: string[] = [];

  // Mock diction analysis
  // In production, this would analyze 3-8kHz energy near beats for consonant clarity
  const validFrames = frames.filter((f) => f.confidence > 0.5);
  const dictionScore = (validFrames.length / frames.length) * 100;

  if (dictionScore < 60) {
    tips.push('Enunciation unclear—focus on crisp consonants');
  } else if (dictionScore < 80) {
    tips.push('Good clarity—emphasize consonants at phrase starts');
  }

  return { score: dictionScore, tips };
}

/**
 * Analyze dynamics (volume control)
 */
function analyzeDynamics(frames: AudioFrame[]): { score: number; tips: string[] } {
  const tips: string[] = [];

  if (frames.length === 0) {
    return { score: 0, tips: ['No audio detected'] };
  }

  const rmsValues = frames.map((f) => f.rms);
  const maxRms = Math.max(...rmsValues);
  const minRms = Math.min(...rmsValues.filter((r) => r > 0));

  // Check for dynamic range (should have some variation but not too extreme)
  const dynamicRange = maxRms > 0 && minRms > 0 ? 20 * Math.log10(maxRms / minRms) : 0;

  let score = 100;

  if (dynamicRange < 3) {
    score = 70;
    tips.push('Dynamics too flat—add more expression with volume variation');
  } else if (dynamicRange > 20) {
    score = 75;
    tips.push('Excessive volume variation—aim for more controlled dynamics');
  }

  return { score, tips };
}

/**
 * Calculate overall weighted score
 */
function calculateOverallScore(scores: {
  intonation: number;
  timing: number;
  breath: number;
  diction: number;
  dynamics: number;
}): number {
  const overall =
    scores.intonation * SCORE_WEIGHTS.intonation +
    scores.timing * SCORE_WEIGHTS.timing +
    scores.breath * SCORE_WEIGHTS.breath +
    scores.diction * SCORE_WEIGHTS.diction +
    scores.dynamics * SCORE_WEIGHTS.dynamics;

  return Math.round(overall);
}

/**
 * Analyze complete practice session
 */
export function analyzePracticeSession(
  frames: AudioFrame[],
  section: Section,
  targetPitchHz?: number
): AnalysisResult {
  // Analyze each metric
  const intonationAnalysis = analyzeIntonation(frames, targetPitchHz);
  const timingAnalysis = analyzeTiming(frames, section);
  const breathAnalysis = analyzeBreath(frames);
  const dictionAnalysis = analyzeDiction(frames);
  const dynamicsAnalysis = analyzeDynamics(frames);

  // Combine scores
  const scores = {
    intonation: intonationAnalysis.score,
    timing: timingAnalysis.score,
    breath: breathAnalysis.score,
    diction: dictionAnalysis.score,
    dynamics: dynamicsAnalysis.score,
  };

  const overall = calculateOverallScore(scores);

  // Combine all tips
  const allTips = [
    ...intonationAnalysis.tips,
    ...timingAnalysis.tips,
    ...breathAnalysis.tips,
    ...dictionAnalysis.tips,
    ...dynamicsAnalysis.tips,
  ];

  // Add overall performance tip
  if (overall >= 90) {
    allTips.unshift('Excellent performance! Keep up the great work.');
  } else if (overall >= 75) {
    allTips.unshift('Good job! Focus on the tips below to improve further.');
  } else if (overall >= 60) {
    allTips.unshift('Decent effort. Practice the areas below to level up.');
  } else {
    allTips.unshift('Keep practicing! Focus on fundamentals first.');
  }

  return {
    intonationScore: Math.round(scores.intonation),
    timingScore: Math.round(scores.timing),
    breathScore: Math.round(scores.breath),
    dictionScore: Math.round(scores.diction),
    dynamicsScore: Math.round(scores.dynamics),
    overall,
    tips: allTips,
  };
}

/**
 * Generate coaching tips based on score patterns
 */
export function generateCoachingTips(result: AnalysisResult): string[] {
  const tips: string[] = [...result.tips];

  // Identify weakest area and provide specific guidance
  const scores = [
    { name: 'intonation', score: result.intonationScore, focus: 'pitch accuracy' },
    { name: 'timing', score: result.timingScore, focus: 'rhythm and timing' },
    { name: 'breath', score: result.breathScore, focus: 'breath support' },
    { name: 'diction', score: result.dictionScore, focus: 'enunciation' },
    { name: 'dynamics', score: result.dynamicsScore, focus: 'expression' },
  ];

  scores.sort((a, b) => a.score - b.score);

  if (scores[0].score < 70) {
    tips.push(`Primary focus: improve ${scores[0].focus}—practice targeted drills`);
  }

  return tips;
}
