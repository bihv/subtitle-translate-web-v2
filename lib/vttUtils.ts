import type { SubtitleItem } from './types';
import { srtTimeToVttTime, stripBom, vttTimeToSrtTime } from './utils';

export type VttItem = SubtitleItem;

const VTT_TIME_REGEX =
  /^((?:\d{1,2}:)?\d{2}:\d{2}\.\d{3})\s+-->\s+((?:\d{1,2}:)?\d{2}:\d{2}\.\d{3})(?:\s+.*)?$/;

/**
 * Parse WebVTT file content into an array of SubtitleItem.
 * Properly skips WEBVTT header metadata (Kind:, Language:, etc.), NOTE, STYLE, and REGION blocks,
 * and supports both H:MM:SS.mmm and MM:SS.mmm timestamps.
 */
export function parse(content: string): SubtitleItem[] {
  const cleaned = stripBom(content).replace(/\r\n?/g, '\n').trim();
  if (!cleaned) return [];

  const blocks = cleaned.split(/\n\s*\n/);
  const subtitles: SubtitleItem[] = [];
  let nextId = 1;

  for (let blockIdx = 0; blockIdx < blocks.length; blockIdx++) {
    const rawLines = blocks[blockIdx]
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    if (rawLines.length === 0) continue;

    const firstLine = rawLines[0];

    // Skip WEBVTT file header block (including Kind:, Language:, etc.)
    if (blockIdx === 0 && /^WEBVTT(?:\s|$)/i.test(firstLine)) {
      // Defensive: if a malformed file has cue timestamps in the first block without a blank line, keep those lines
      const arrowIndex = rawLines.findIndex((l) => VTT_TIME_REGEX.test(l));
      if (arrowIndex === -1) {
        continue;
      }
      rawLines.splice(0, arrowIndex);
    }

    const head = rawLines[0];
    if (/^(?:NOTE|STYLE|REGION)(?:\s|$)/i.test(head)) {
      continue;
    }

    // Determine whether the block starts with a cue identifier or directly with a timestamp line
    let cueId: number | null = null;
    let timeLineIdx = -1;

    if (VTT_TIME_REGEX.test(rawLines[0])) {
      timeLineIdx = 0;
    } else if (rawLines.length >= 2 && VTT_TIME_REGEX.test(rawLines[1])) {
      const parsedId = /^\d+$/.test(rawLines[0]) ? Number.parseInt(rawLines[0], 10) : NaN;
      cueId = Number.isFinite(parsedId) && parsedId > 0 ? parsedId : null;
      timeLineIdx = 1;
    } else {
      continue;
    }

    const timeMatch = rawLines[timeLineIdx].match(VTT_TIME_REGEX);
    if (!timeMatch) continue;

    const text = rawLines.slice(timeLineIdx + 1).join('\n').trim();
    if (!text) continue;

    const id = cueId ?? nextId;
    nextId = Math.max(nextId + 1, id + 1);

    subtitles.push({
      id,
      startTime: vttTimeToSrtTime(timeMatch[1]),
      endTime: vttTimeToSrtTime(timeMatch[2]),
      text,
    });
  }

  return subtitles;
}

/**
 * Generate WebVTT content from SubtitleItem array
 */
export function stringify(subtitles: SubtitleItem[]): string {
  const cues = subtitles
    .map((subtitle) => {
      const startTime = srtTimeToVttTime(subtitle.startTime);
      const endTime = srtTimeToVttTime(subtitle.endTime);
      return `${subtitle.id}\n${startTime} --> ${endTime}\n${subtitle.text}`;
    })
    .join('\n\n');

  return cues ? `WEBVTT\n\n${cues}` : 'WEBVTT\n\n';
}

export { parse as parseVTT, stringify as stringifyVTT };
