import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useTextMeasure } from '@/hooks/useTextMeasure';

interface TextClampProps {
  text: string;
  maxLines?: number;
  font?: string;
  lineHeight?: number;
  showToggle?: boolean;
  expandLabel?: string;
  collapseLabel?: string;
  className?: string;
  textClassName?: string;
}

/**
 * Render teks dengan line clamp yang akurat menggunakan Pretext.
 * Menampilkan tombol "Selengkapnya" jika teks melebihi maxLines.
 *
 * @example
 * <TextClamp text={longText} maxLines={3} />
 */
export default function TextClamp({
  text,
  maxLines = 3,
  font,
  lineHeight = 20,
  showToggle = true,
  expandLabel = 'Selengkapnya',
  collapseLabel = 'Sembunyikan',
  className,
  textClassName,
}: TextClampProps) {
  const [expanded, setExpanded] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Observe container width
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { lineCount } = useTextMeasure(text, containerWidth, { font, lineHeight });

  const isClamped = lineCount > maxLines;
  const clampStyle = !expanded && isClamped
    ? { display: '-webkit-box', WebkitLineClamp: maxLines, WebkitBoxOrient: 'vertical' as const, overflow: 'hidden' }
    : undefined;

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <p
        className={cn('text-sm leading-relaxed text-black-600', textClassName)}
        style={clampStyle}
      >
        {text}
      </p>

      {showToggle && isClamped && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-1 text-xs font-semibold text-primary-500 hover:text-primary-600 transition-colors"
        >
          {expanded ? collapseLabel : expandLabel}
        </button>
      )}
    </div>
  );
}
