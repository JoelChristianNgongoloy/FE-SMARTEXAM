import { useMemo } from 'react';
import { measureText, measureTextDetailed } from '@/lib/text-measure';
import type { TextMeasurement, DetailedTextMeasurement } from '@/lib/text-measure';

interface UseTextMeasureOptions {
  font?: string;
  lineHeight?: number;
  whiteSpace?: 'normal' | 'pre-wrap';
  detailed?: boolean;
}

/**
 * Reactive text measurement hook.
 * Mengukur teks secara akurat tanpa DOM reflow.
 *
 * @example
 * const { height, lineCount } = useTextMeasure(text, 300);
 * const { height, lineCount, lines } = useTextMeasure(text, 300, { detailed: true });
 */
export function useTextMeasure(
  text: string,
  maxWidth: number,
  options?: UseTextMeasureOptions & { detailed: true },
): DetailedTextMeasurement;
export function useTextMeasure(
  text: string,
  maxWidth: number,
  options?: UseTextMeasureOptions,
): TextMeasurement;
export function useTextMeasure(
  text: string,
  maxWidth: number,
  options?: UseTextMeasureOptions,
): TextMeasurement | DetailedTextMeasurement {
  return useMemo(() => {
    if (!text || maxWidth <= 0) {
      return options?.detailed
        ? { height: 0, lineCount: 0, lines: [] }
        : { height: 0, lineCount: 0 };
    }

    if (options?.detailed) {
      return measureTextDetailed(text, maxWidth, options);
    }

    return measureText(text, maxWidth, options);
  }, [text, maxWidth, options?.font, options?.lineHeight, options?.whiteSpace, options?.detailed]);
}
