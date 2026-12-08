import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { TranslationResult } from './types';

/**
 * Combine classNames with tailwind merge
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Strip UTF-8 BOM if present at the start of text
 */
export function stripBom(content: string): string {
  return content.charCodeAt(0) === 0xfeff ? content.slice(1) : content;
}

/**
 * Normalize an SRT/VTT-style timestamp to HH:MM:SS,mmm
 */
export function normalizeSrtTimestamp(time: string): string {
  const cleaned = time.trim().replace('.', ',');
  const parts = cleaned.split(':');
  if (parts.length === 2) {
    const [minutes, secMs] = parts;
    return `00:${minutes.padStart(2, '0')}:${padSecondsMs(secMs)}`;
  }
  if (parts.length === 3) {
    const [hours, minutes, secMs] = parts;
    return `${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}:${padSecondsMs(secMs)}`;
  }
  return cleaned;
}

function padSecondsMs(secMs: string): string {
  const [sec = '00', ms = '000'] = secMs.split(',');
  return `${sec.padStart(2, '0')},${ms.padEnd(3, '0').slice(0, 3)}`;
}

/**
 * Convert SRT timestamp (HH:MM:SS,mmm) to VTT timestamp (HH:MM:SS.mmm)
 */
export function srtTimeToVttTime(time: string): string {
  return normalizeSrtTimestamp(time).replace(',', '.');
}

/**
 * Convert VTT timestamp (H:MM:SS.mmm or MM:SS.mmm) to SRT timestamp (HH:MM:SS,mmm)
 */
export function vttTimeToSrtTime(time: string): string {
  return normalizeSrtTimestamp(time);
}

/**
 * Convert ASS timestamp (h:mm:ss.cc) to SRT timestamp (HH:MM:SS,mmm)
 */
export function assTimeToSrtTime(time: string): string {
  const trimmed = time.trim();
  const match = trimmed.match(/^(\d{1,2}):(\d{1,2}):(\d{1,2})\.(\d{1,3})$/);
  if (!match) return trimmed;

  const [, h, m, s, frac] = match;
  const ms =
    frac.length === 1
      ? Number.parseInt(frac, 10) * 100
      : frac.length === 2
        ? Number.parseInt(frac, 10) * 10
        : Number.parseInt(frac.slice(0, 3), 10);

  return `${h.padStart(2, '0')}:${m.padStart(2, '0')}:${s.padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

/**
 * Convert SRT timestamp (HH:MM:SS,mmm) to ASS timestamp (h:mm:ss.cc)
 * Uses total-millisecond rounding with carry-over so 995ms carries cleanly to the next second.
 */
export function srtTimeToAssTime(time: string): string {
  const normalized = normalizeSrtTimestamp(time);
  const match = normalized.match(/^(\d+):(\d{2}):(\d{2}),(\d{3})$/);
  if (!match) return time.trim();

  const hours = Number.parseInt(match[1], 10);
  const minutes = Number.parseInt(match[2], 10);
  const seconds = Number.parseInt(match[3], 10);
  const millis = Number.parseInt(match[4], 10);

  const totalMs = ((hours * 3600 + minutes * 60 + seconds) * 1000) + millis;
  const totalCs = Math.round(totalMs / 10);

  const cs = totalCs % 100;
  const totalSeconds = Math.floor(totalCs / 100);
  const s = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const m = totalMinutes % 60;
  const h = Math.floor(totalMinutes / 60);

  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

/**
 * Extract JSON payload from an AI response (handles markdown code fences and surrounding prose)
 */
function extractJsonFromResponse(responseText: string): unknown | null {
  const trimmed = responseText.trim();
  if (!trimmed) return null;

  const candidates: string[] = [];

  // Prefer fenced code blocks if present
  const fenceRegex = /```(?:json)?\s*([\s\S]*?)```/gi;
  let fenceMatch: RegExpExecArray | null;
  while ((fenceMatch = fenceRegex.exec(trimmed)) !== null) {
    if (fenceMatch[1]?.trim()) {
      candidates.push(fenceMatch[1].trim());
    }
  }

  candidates.push(trimmed);

  // Also try extracting outermost object or array from each candidate
  const expanded: string[] = [];
  for (const candidate of candidates) {
    expanded.push(candidate);
    const objMatch = candidate.match(/\{[\s\S]*\}/);
    if (objMatch) expanded.push(objMatch[0]);
    const arrMatch = candidate.match(/\[[\s\S]*\]/);
    if (arrMatch) expanded.push(arrMatch[0]);
  }

  for (const text of expanded) {
    try {
      return JSON.parse(text);
    } catch {
      // Try next candidate
    }
  }

  return null;
}

function extractTranslationItemText(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value).trim();
  }
  if (typeof value === 'object' && !Array.isArray(value)) {
    const record = value as Record<string, unknown>;
    const candidate =
      record.t !== undefined
        ? record.t
        : record.text !== undefined
          ? record.text
          : record.translation;
    return extractTranslationItemText(candidate);
  }
  return '';
}

function extractItemIndex(value: unknown, expectedCount: number): number | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return null;
  }
  const rawIndex = (value as Record<string, unknown>).i;
  let index: number | null = null;
  if (typeof rawIndex === 'number' && Number.isInteger(rawIndex)) {
    index = rawIndex;
  } else if (typeof rawIndex === 'string') {
    const trimmed = rawIndex.trim();
    if (/^\d+$/.test(trimmed)) {
      const parsed = Number.parseInt(trimmed, 10);
      if (Number.isSafeInteger(parsed)) {
        index = parsed;
      }
    }
  }
  if (index === null || index < 0 || index >= expectedCount) {
    return null;
  }
  return index;
}

/**
 * Parse a batch translation response into validated TranslationResult[].
 * Validates output array length and never populates fake "[Error: ...]" strings as text.
 */
export function parseBatchTranslationResponse(
  responseText: string,
  expectedCount: number
): TranslationResult[] {
  if (expectedCount <= 0) return [];

  const parsed = extractJsonFromResponse(responseText);
  if (parsed === null) {
    return Array.from({ length: expectedCount }, () => ({
      text: '',
      error: 'Failed to parse translation response as JSON',
    }));
  }

  let rawArray: unknown[] | undefined;
  if (Array.isArray(parsed)) {
    rawArray = parsed;
  } else if (typeof parsed === 'object' && parsed !== null) {
    const record = parsed as Record<string, unknown>;
    if (Array.isArray(record.translations)) {
      rawArray = record.translations;
    } else {
      const firstArray = Object.values(record).find((val) => Array.isArray(val));
      if (Array.isArray(firstArray)) {
        rawArray = firstArray;
      }
    }
  }

  if (!rawArray) {
    return Array.from({ length: expectedCount }, () => ({
      text: '',
      error: 'Response JSON does not contain a translations array',
    }));
  }

  // Reject over-long arrays to prevent silent cue misalignment
  if (rawArray.length > expectedCount) {
    return Array.from({ length: expectedCount }, () => ({
      text: '',
      error: `Translation count mismatch: expected ${expectedCount}, received ${rawArray.length}`,
    }));
  }

  // If items are indexed objects (e.g. [{"i": 0, "t": "..."}]), map by their explicit index
  const indexedEntries = rawArray.map((item) => extractItemIndex(item, expectedCount));
  const useExplicitIndices =
    rawArray.length > 0 && indexedEntries.every((idx) => idx !== null);

  if (useExplicitIndices) {
    const mapped: Array<TranslationResult | undefined> = new Array(expectedCount);
    for (let k = 0; k < rawArray.length; k++) {
      const idx = indexedEntries[k]!;
      if (mapped[idx] !== undefined) continue;
      const text = extractTranslationItemText(rawArray[k]);
      mapped[idx] = text
        ? { text }
        : {
            text: '',
            error: `Empty translation for item ${idx + 1}/${expectedCount}`,
          };
    }
    return Array.from({ length: expectedCount }, (_, idx) =>
      mapped[idx] ?? {
        text: '',
        error: `Missing translation ${idx + 1}/${expectedCount} (received ${rawArray!.length})`,
      }
    );
  }

  return Array.from({ length: expectedCount }, (_, index) => {
    if (index >= rawArray!.length) {
      return {
        text: '',
        error: `Missing translation ${index + 1}/${expectedCount} (received ${rawArray!.length})`,
      };
    }

    const value = rawArray![index];
    if (value === null || value === undefined) {
      return {
        text: '',
        error: `Empty translation for item ${index + 1}/${expectedCount}`,
      };
    }

    const text = extractTranslationItemText(value);
    if (!text) {
      return {
        text: '',
        error: `Empty translation for item ${index + 1}/${expectedCount}`,
      };
    }

    return { text };
  });
}

/**
 * Compute an optimal batch size for subtitle translation based on subtitle count and average text length.
 * Used identically by BatchTranslator and tokenEstimator so cost estimates match runtime batching.
 */
export function calculateDynamicBatchSize(items: ReadonlyArray<{ text: string }>): number {
  const count = items.length;
  if (count === 0) return 10;
  if (count <= 15) return count;

  const totalChars = items.reduce((sum, item) => sum + item.text.length, 0);
  const avgChars = totalChars / count;

  if (avgChars > 160) return 15;
  if (count <= 60) return 20;
  if (count <= 300) return 35;
  return 45;
}
