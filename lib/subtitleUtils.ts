import * as srtUtils from './srtUtils';
import * as vttUtils from './vttUtils';
import * as assUtils from './assUtils';
import type { SubtitleFormat, SubtitleItem } from './types';
import { stripBom } from './utils';

export type { SubtitleFormat, SubtitleItem } from './types';
export { parseSRT, stringifySRT } from './srtUtils';
export { parseVTT, stringifyVTT } from './vttUtils';
export { parseASS, stringifyASS } from './assUtils';
export {
  stripBom,
  normalizeSrtTimestamp,
  srtTimeToVttTime,
  vttTimeToSrtTime,
  assTimeToSrtTime,
  srtTimeToAssTime,
} from './utils';

/**
 * Detect subtitle format based on filename extension
 */
export function detectFormat(filename: string): SubtitleFormat | null {
  const ext = filename.toLowerCase().trim().split('.').pop();
  if (ext === 'srt') return 'srt';
  if (ext === 'vtt') return 'vtt';
  if (ext === 'ass') return 'ass';
  return null;
}

/**
 * Detect subtitle format from file content (stripping UTF-8 BOM) with optional filename fallback
 */
export function detectSubtitleFormat(
  contentOrFilename: string,
  filename?: string
): SubtitleFormat | null {
  const cleaned = stripBom(contentOrFilename).trimStart();

  if (/^WEBVTT(?:\s|$)/i.test(cleaned)) {
    return 'vtt';
  }
  if (/^\[Script Info\]/im.test(cleaned) || /^\[Events\]/im.test(cleaned) || /^Dialogue:/im.test(cleaned)) {
    return 'ass';
  }
  if (/\d{1,2}:\d{2}:\d{2},\d{3}\s*-->\s*\d{1,2}:\d{2}:\d{2},\d{3}/.test(cleaned)) {
    return 'srt';
  }

  if (filename) {
    return detectFormat(filename);
  }
  if (!cleaned.includes('\n')) {
    return detectFormat(cleaned);
  }
  return null;
}

/**
 * Parse subtitle content based on format
 */
export function parseSubtitle(content: string, format: SubtitleFormat): SubtitleItem[] {
  switch (format) {
    case 'srt':
      return srtUtils.parse(content);
    case 'vtt':
      return vttUtils.parse(content);
    case 'ass':
      return assUtils.parse(content);
    default:
      throw new Error(`Unsupported subtitle format: ${format}`);
  }
}

/**
 * Generate subtitle content based on format
 */
export function stringifySubtitle(subtitles: SubtitleItem[], format: SubtitleFormat): string {
  switch (format) {
    case 'srt':
      return srtUtils.stringify(subtitles);
    case 'vtt':
      return vttUtils.stringify(subtitles);
    case 'ass':
      return assUtils.stringify(subtitles);
    default:
      throw new Error(`Unsupported subtitle format: ${format}`);
  }
}

/**
 * Build exportable subtitle text (monolingual or bilingual)
 */
export function buildExportContent(
  subtitles: SubtitleItem[],
  format: SubtitleFormat,
  bilingual: boolean = false
): string {
  const mapped: SubtitleItem[] = subtitles.map((sub) => {
    if (bilingual) {
      const hasTranslation = Boolean(sub.translatedText?.trim()) && sub.status !== 'error';
      return {
        ...sub,
        text: hasTranslation ? `${sub.text}\n${sub.translatedText}` : sub.text,
      };
    }

    return {
      ...sub,
      text: sub.translatedText?.trim() ? sub.translatedText : sub.text,
    };
  });

  return stringifySubtitle(mapped, format);
}

/**
 * Trigger a browser download for a Blob or string without external dependencies
 */
export function downloadBlob(
  data: Blob | string,
  filename: string,
  mimeType: string = 'text/plain;charset=utf-8'
): void {
  if (typeof window === 'undefined') return;

  const blob = data instanceof Blob ? data : new Blob([data], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export interface ExportSubtitlesOptions {
  format: SubtitleFormat;
  fileName: string;
  targetLanguage: string;
  bilingual?: boolean;
}

/**
 * Format, package, and download translated subtitles; returns the exported filename.
 */
export function exportSubtitles(
  subtitles: SubtitleItem[],
  { format, fileName, targetLanguage, bilingual = false }: ExportSubtitlesOptions
): string {
  const content = buildExportContent(subtitles, format, bilingual);
  const baseName = fileName.replace(/\.(srt|vtt|ass)$/i, '');
  const langSlug = targetLanguage.toLowerCase().replace(/\s+/g, '_');
  const suffix = bilingual ? `_bilingual_${langSlug}` : `_${langSlug}`;
  const outName = `${baseName}${suffix}${getFileExtension(format)}`;

  downloadBlob(content, outName);
  return outName;
}

/**
 * Get all supported subtitle extensions
 */
export function getSupportedExtensions(): string[] {
  return ['.srt', '.vtt', '.ass'];
}

/**
 * Get MIME type for file input accept attribute
 */
export function getAcceptAttribute(): string {
  return '.srt,.vtt,.ass,text/plain,text/srt,text/vtt,application/x-subrip,text/x-ass';
}

/**
 * Get formatted file extension for export
 */
export function getFileExtension(format: SubtitleFormat): string {
  return `.${format}`;
}
