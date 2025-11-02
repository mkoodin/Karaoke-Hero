/**
 * LRC file parser utility
 * Parses .lrc lyric files with timestamps
 */
import { LrcLine } from '../types';

/**
 * Parse LRC timestamp format [mm:ss.xx] to milliseconds
 */
function parseTimestamp(timestamp: string): number {
  const match = timestamp.match(/\[(\d+):(\d+)\.(\d+)\]/);
  if (!match) return 0;

  const minutes = parseInt(match[1], 10);
  const seconds = parseInt(match[2], 10);
  const centiseconds = parseInt(match[3], 10);

  return minutes * 60000 + seconds * 1000 + centiseconds * 10;
}

/**
 * Parse LRC file content into structured lyric lines
 */
export function parseLrc(lrcContent: string): LrcLine[] {
  const lines = lrcContent.split('\n');
  const lrcLines: LrcLine[] = [];

  for (const line of lines) {
    // Skip metadata lines and empty lines
    if (line.startsWith('[ti:') || line.startsWith('[ar:') || line.startsWith('[al:') || !line.trim()) {
      continue;
    }

    // Match lines with timestamp [mm:ss.xx]text
    const match = line.match(/^(\[\d+:\d+\.\d+\])(.*)$/);
    if (match) {
      const timestamp = parseTimestamp(match[1]);
      const text = match[2].trim();

      lrcLines.push({
        timestampMs: timestamp,
        text,
      });
    }
  }

  // Sort by timestamp
  lrcLines.sort((a, b) => a.timestampMs - b.timestampMs);

  return lrcLines;
}

/**
 * Get active lyric line at a given time
 */
export function getActiveLyric(lrcLines: LrcLine[], currentMs: number): LrcLine | null {
  if (lrcLines.length === 0) return null;

  // Find the most recent line that has passed
  for (let i = lrcLines.length - 1; i >= 0; i--) {
    if (lrcLines[i].timestampMs <= currentMs) {
      return lrcLines[i];
    }
  }

  return null;
}

/**
 * Get upcoming lyric lines (next N lines)
 */
export function getUpcomingLyrics(lrcLines: LrcLine[], currentMs: number, count: number = 2): LrcLine[] {
  const upcomingLines: LrcLine[] = [];

  for (const line of lrcLines) {
    if (line.timestampMs > currentMs) {
      upcomingLines.push(line);
      if (upcomingLines.length >= count) {
        break;
      }
    }
  }

  return upcomingLines;
}

/**
 * Format milliseconds to mm:ss display
 */
export function formatTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

/**
 * Generate LRC content from lyric lines
 */
export function generateLrc(lines: LrcLine[], metadata?: { title?: string; artist?: string; album?: string }): string {
  let lrc = '';

  // Add metadata
  if (metadata?.title) lrc += `[ti:${metadata.title}]\n`;
  if (metadata?.artist) lrc += `[ar:${metadata.artist}]\n`;
  if (metadata?.album) lrc += `[al:${metadata.album}]\n`;
  lrc += '\n';

  // Add lyric lines
  for (const line of lines) {
    const minutes = Math.floor(line.timestampMs / 60000);
    const seconds = Math.floor((line.timestampMs % 60000) / 1000);
    const centiseconds = Math.floor((line.timestampMs % 1000) / 10);

    const timestamp = `[${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}]`;

    lrc += `${timestamp}${line.text}\n`;
  }

  return lrc;
}
