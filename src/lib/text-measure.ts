import { prepare, layout, prepareWithSegments, layoutWithLines, setLocale } from '@chenglou/pretext';
import type { PreparedText, PreparedTextWithSegments, LayoutLine } from '@chenglou/pretext';

// ---------------------------------------------------------------------------
// Default font — sesuai theme (Inter, 14px/20px = --fs-p-sm / --lh-p-sm)
// ---------------------------------------------------------------------------

const DEFAULT_FONT = '400 14px Inter';
const DEFAULT_LINE_HEIGHT = 20;

// Set locale ke Indonesian
setLocale('id-ID');

// ---------------------------------------------------------------------------
// Simple measurement — hitung height & lineCount
// ---------------------------------------------------------------------------

export interface TextMeasurement {
  height: number;
  lineCount: number;
}

export function measureText(
  text: string,
  maxWidth: number,
  options?: {
    font?: string;
    lineHeight?: number;
    whiteSpace?: 'normal' | 'pre-wrap';
  },
): TextMeasurement {
  const font = options?.font ?? DEFAULT_FONT;
  const lineHeight = options?.lineHeight ?? DEFAULT_LINE_HEIGHT;

  const prepared = prepare(text, font, {
    whiteSpace: options?.whiteSpace,
  });

  return layout(prepared, maxWidth, lineHeight);
}

// ---------------------------------------------------------------------------
// Detailed measurement — termasuk data per baris
// ---------------------------------------------------------------------------

export interface DetailedTextMeasurement {
  height: number;
  lineCount: number;
  lines: LayoutLine[];
}

export function measureTextDetailed(
  text: string,
  maxWidth: number,
  options?: {
    font?: string;
    lineHeight?: number;
    whiteSpace?: 'normal' | 'pre-wrap';
  },
): DetailedTextMeasurement {
  const font = options?.font ?? DEFAULT_FONT;
  const lineHeight = options?.lineHeight ?? DEFAULT_LINE_HEIGHT;

  const prepared = prepareWithSegments(text, font, {
    whiteSpace: options?.whiteSpace,
  });

  return layoutWithLines(prepared, maxWidth, lineHeight);
}

// ---------------------------------------------------------------------------
// Textarea height calculator — untuk auto-resize
// ---------------------------------------------------------------------------

export function measureTextareaHeight(
  text: string,
  maxWidth: number,
  options?: {
    font?: string;
    lineHeight?: number;
    minLines?: number;
    maxLines?: number;
    paddingY?: number;
  },
): number {
  const font = options?.font ?? DEFAULT_FONT;
  const lineHeight = options?.lineHeight ?? DEFAULT_LINE_HEIGHT;
  const minLines = options?.minLines ?? 3;
  const maxLines = options?.maxLines ?? Infinity;
  const paddingY = options?.paddingY ?? 32; // 16px top + 16px bottom (p-4)

  const prepared = prepare(text, font, { whiteSpace: 'pre-wrap' });
  const { lineCount } = layout(prepared, maxWidth, lineHeight);

  const clampedLines = Math.max(minLines, Math.min(maxLines, lineCount));
  return clampedLines * lineHeight + paddingY;
}

// Re-export types for convenience
export type { PreparedText, PreparedTextWithSegments, LayoutLine };
