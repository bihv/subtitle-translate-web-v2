import type { SubtitleItem } from './types';
import { normalizeSrtTimestamp, stripBom } from './utils';

export type SrtItem = SubtitleItem;

const SRT_TIME_REGEX =
  /(\d{1,2}:\d{2}:\d{2}[,\.]\d{3})\s*-->\s*(\d{1,2}:\d{2}:\d{2}[,\.]\d{3})/;

/**
 * Parse SRT file content into an array of SubtitleItem
 */
export function parse(content: string): SubtitleItem[] {
  const cleaned = stripBom(content).trim();
  if (!cleaned) return [];

  const blocks = cleaned.split(/\r?\n\s*\r?\n/);
  const subtitles: SubtitleItem[] = [];
  let fallbackId = 1;

  for (const block of blocks) {
    const lines = block.split(/\r?\n/);
    if (lines.length < 2) continue;

    let timeLineIndex = 0;
    let id = fallbackId;

    const firstLine = lines[0].trim();
    if (/^\d+$/.test(firstLine)) {
      id = Number.parseInt(firstLine, 10);
      timeLineIndex = 1;
    }

    if (timeLineIndex >= lines.length) continue;

    const timeMatch = lines[timeLineIndex].match(SRT_TIME_REGEX);
    if (!timeMatch) continue;

    const startTime = normalizeSrtTimestamp(timeMatch[1]);
    const endTime = normalizeSrtTimestamp(timeMatch[2]);
    const text = lines.slice(timeLineIndex + 1).join('\n').trim();
    if (!text) continue;

    subtitles.push({
      id,
      startTime,
      endTime,
      text,
    });
    fallbackId = Math.max(fallbackId + 1, id + 1);
  }

  return subtitles;
}

/**
 * Generate SRT content from SubtitleItem array
 */
export function stringify(subtitles: SubtitleItem[]): string {
  return subtitles
    .map(
      (subtitle) =>
        `${subtitle.id}\n${normalizeSrtTimestamp(subtitle.startTime)} --> ${normalizeSrtTimestamp(subtitle.endTime)}\n${subtitle.text}`
    )
    .join('\n\n');
}

export { parse as parseSRT, stringify as stringifySRT };
