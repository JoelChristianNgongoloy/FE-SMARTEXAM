import { useEffect, useState, useCallback } from 'react';

interface Slide {
  title: string;
  desc: string;
}

interface SlideCarouselProps {
  slides: Slide[];
  interval?: number;
}

export default function SlideCarousel({ slides, interval = 4000 }: SlideCarouselProps) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<'enter' | 'exit'>('enter');

  const goNext = useCallback(() => {
    setDirection('exit');
    const timeout = setTimeout(() => {
      setActive((prev) => (prev + 1) % slides.length);
      setDirection('enter');
    }, 300);
    return () => clearTimeout(timeout);
  }, [slides.length]);

  useEffect(() => {
    const id = setInterval(goNext, interval);
    return () => clearInterval(id);
  }, [goNext, interval]);

  const slide = slides[active];

  return (
    <div className="mt-2">
      <div
        className="transition-all duration-300 ease-in-out"
        style={{
          opacity: direction === 'enter' ? 1 : 0,
          transform: direction === 'enter' ? 'translateY(0)' : 'translateY(12px)',
        }}
      >
        <h2 className="text-[1.75rem] font-extrabold text-black-900 leading-snug whitespace-pre-line">
          {slide.title}
        </h2>
        <p className="text-sm text-white-500 mt-4 leading-relaxed max-w-sm mx-auto">
          {slide.desc}
        </p>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2.5 mt-9">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => { setDirection('exit'); setTimeout(() => { setActive(i); setDirection('enter'); }, 300); }}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === active
                ? 'w-8 bg-primary-500'
                : 'w-2.5 bg-white-300/50 hover:bg-white-400/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
