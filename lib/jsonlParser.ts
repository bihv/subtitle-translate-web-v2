import type { OnTranslationItem, TranslationResult } from './types';
import { parseBatchTranslationResponse } from './utils';

export interface BuildJsonlBatchPromptOptions {
  texts: string[];
  targetLanguage: string;
  prompt?: string;
  context?: string;
}

export interface JsonlStreamParser {
  push(chunk: string): void;
  flush(): TranslationResult[];
}

/**
 * Build a batch translation prompt instructing the LLM to emit strict JSON Lines (JSONL),
 * one object per line: {"i":0,"t":"..."} with 0-based index and no wrapper or markdown fences.
 */
export function buildJsonlBatchPrompt({
  texts,
  targetLanguage,
  prompt = '',
  context = '',
}: BuildJsonlBatchPromptOptions): string {
  const instruction = prompt.trim()
    ? prompt.replace(/\{language\}/gi, targetLanguage)
    : `Translate the following subtitles to ${targetLanguage}, maintaining the original meaning, tone, style, and nuances. Keep translations concise and suitable for subtitles.`;

  const trimmedContext = context.trim();
  const contextSection = trimmedContext
    ? `Context from previous subtitles:\n${trimmedContext}\n\n`
    : '';

  const indexedInput = texts.map((text, index) => JSON.stringify({ i: index, s: text })).join('\n');

  return `You are a professional subtitle translator. Translate the following subtitles to ${targetLanguage}.

${instruction}

${contextSection}Translate every indexed item (0 to ${Math.max(0, texts.length - 1)}, total ${texts.length} items) to ${targetLanguage}.
Output STRICTLY JSON Lines (JSONL): one valid JSON object per line in the format {"i":0,"t":"..."}.
Rules:
- "i" must be the exact 0-based integer index from the input.
- "t" must be the translated subtitle text (escape any internal line breaks as \\n so each item remains a single line).
- Emit lines in order from 0 to ${Math.max(0, texts.length - 1)} without merging, splitting, skipping, or adding items.
- Do NOT wrap in a JSON array or outer object.
- Do NOT include markdown code fences (\`\`\`), trailing commas, or any commentary.

Example:
Input:
{"i":0,"s":"Hello, how are you?"}
{"i":1,"s":"I'm fine, thank you."}
Output:
{"i":0,"t":"Xin chào, bạn khỏe không?"}
{"i":1,"t":"Tôi khỏe, cảm ơn bạn."}

Input (${texts.length} items):
${indexedInput}`;
}

function parseNonNegativeInt(value: unknown): number | null {
  if (typeof value === 'number') {
    return Number.isInteger(value) && value >= 0 ? value : null;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!/^\d+$/.test(trimmed)) return null;
    const parsed = Number.parseInt(trimmed, 10);
    return Number.isSafeInteger(parsed) ? parsed : null;
  }
  return null;
}

function parseJsonObjectLine(line: string): Record<string, unknown> | null {
  const trimmed = line.replace(/^\uFEFF/, '').trim();
  if (!trimmed || trimmed.startsWith('```')) {
    return null;
  }

  // Tolerate an occasional trailing comma if a model formats lines like array entries
  const candidates =
    trimmed.startsWith('{') && trimmed.endsWith('},')
      ? [trimmed, trimmed.slice(0, -1)]
      : [trimmed];

  for (const candidate of candidates) {
    try {
      const parsed: unknown = JSON.parse(candidate);
      if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      // Ignore unparseable lines (commentary, wrapper brackets, etc.)
    }
  }

  return null;
}

function extractTranslatedText(record: Record<string, unknown>): {
  hasTextField: boolean;
  text: string;
} {
  const hasT = Object.prototype.hasOwnProperty.call(record, 't');
  const hasText = Object.prototype.hasOwnProperty.call(record, 'text');
  const hasTranslation = Object.prototype.hasOwnProperty.call(record, 'translation');

  if (!hasT && !hasText && !hasTranslation) {
    return { hasTextField: false, text: '' };
  }

  const raw = hasT ? record.t : hasText ? record.text : record.translation;
  if (typeof raw === 'string') {
    return { hasTextField: true, text: raw.trim() };
  }
  if (typeof raw === 'number' || typeof raw === 'boolean') {
    return { hasTextField: true, text: String(raw).trim() };
  }

  return { hasTextField: true, text: '' };
}

/**
 * Create an incremental JSONL stream parser that emits translated items via `onItem`
 * as soon as each complete line arrives, with full-response JSON fallback on `flush()`.
 */
export function createJsonlStreamParser(
  expectedCount: number,
  onItem?: OnTranslationItem
): JsonlStreamParser {
  const safeCount =
    Number.isFinite(expectedCount) && expectedCount > 0 ? Math.floor(expectedCount) : 0;

  const results: Array<TranslationResult | undefined> = new Array(safeCount);
  let buffer = '';
  let fullRawText = '';
  let parsedCount = 0;
  let flushedResult: TranslationResult[] | null = null;

  const processLine = (rawLine: string): void => {
    if (safeCount === 0) return;

    const cleanLine = rawLine.endsWith('\r') ? rawLine.slice(0, -1) : rawLine;
    const record = parseJsonObjectLine(cleanLine);
    if (!record) return;

    const index = parseNonNegativeInt(record.i);
    if (index === null || index < 0 || index >= safeCount) return;

    // Ignore duplicate indices
    if (results[index] !== undefined) return;

    const { hasTextField, text } = extractTranslatedText(record);
    if (!hasTextField) return;

    const result: TranslationResult = text
      ? { text }
      : {
          text: '',
          error: `Empty translation for item ${index + 1}/${safeCount}`,
        };

    results[index] = result;
    parsedCount += 1;
    onItem?.(index, result);
  };

  return {
    push(chunk: string): void {
      if (!chunk || flushedResult !== null || safeCount === 0) return;

      fullRawText += chunk;
      buffer += chunk;

      let newlineIdx = buffer.indexOf('\n');
      while (newlineIdx !== -1) {
        const line = buffer.slice(0, newlineIdx);
        buffer = buffer.slice(newlineIdx + 1);
        processLine(line);
        newlineIdx = buffer.indexOf('\n');
      }
    },

    flush(): TranslationResult[] {
      if (flushedResult !== null) {
        return flushedResult;
      }

      if (safeCount === 0) {
        flushedResult = [];
        return flushedResult;
      }

      if (buffer.length > 0) {
        const trailing = buffer;
        buffer = '';
        processLine(trailing);
      }

      if (parsedCount === 0) {
        const fallbackResults = parseBatchTranslationResponse(fullRawText, safeCount);
        for (let i = 0; i < fallbackResults.length; i++) {
          const item = fallbackResults[i];
          if (item.text && !item.error) {
            onItem?.(i, item);
          }
        }
        flushedResult = fallbackResults;
        return flushedResult;
      }

      const finalResults: TranslationResult[] = Array.from(
        { length: safeCount },
        (_, index) =>
          results[index] ?? {
            text: '',
            error: `Missing translation for item ${index + 1}/${safeCount} (JSONL stream)`,
          }
      );
      flushedResult = finalResults;
      return flushedResult;
    },
  };
}
