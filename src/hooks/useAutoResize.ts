import { useCallback, useEffect, type RefObject } from 'react';
import { measureTextareaHeight } from '@/lib/text-measure';

interface UseAutoResizeOptions {
  font?: string;
  lineHeight?: number;
  minLines?: number;
  maxLines?: number;
  paddingY?: number;
}

/**
 * Auto-resize textarea berdasarkan konten tanpa DOM reflow.
 * Menggunakan Pretext untuk mengukur tinggi teks secara akurat.
 *
 * @example
 * const textareaRef = useRef<HTMLTextAreaElement>(null);
 * const resize = useAutoResize(textareaRef, { minLines: 3, maxLines: 20 });
 * <textarea ref={textareaRef} onInput={resize} />
 */
export function useAutoResize(
  ref: RefObject<HTMLTextAreaElement | null>,
  options?: UseAutoResizeOptions,
) {
  const resize = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    // Ambil width dari element (minus padding horizontal)
    const style = getComputedStyle(el);
    const paddingX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
    const contentWidth = el.clientWidth - paddingX;

    if (contentWidth <= 0) return;

    const height = measureTextareaHeight(el.value, contentWidth, {
      font: options?.font,
      lineHeight: options?.lineHeight,
      minLines: options?.minLines,
      maxLines: options?.maxLines,
      paddingY: options?.paddingY,
    });

    el.style.height = `${height}px`;
  }, [ref, options?.font, options?.lineHeight, options?.minLines, options?.maxLines, options?.paddingY]);

  // Resize on mount
  useEffect(() => {
    resize();
  }, [resize]);

  return resize;
}
