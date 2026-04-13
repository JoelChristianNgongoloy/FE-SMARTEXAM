import { useEffect, useState } from 'react';
import { useLottie } from 'lottie-react';
import SlideCarousel from '@/components/shared/SlideCarousel';

interface Slide {
  title: string;
  desc: string;
}

interface AuthHeroPanelProps {
  slides: Slide[];
}

export default function AuthHeroPanel({ slides }: AuthHeroPanelProps) {
  const [lottieData, setLottieData] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    fetch('/lottie_examspreparation..json')
      .then((res) => res.json())
      .then(setLottieData)
      .catch(() => {});
  }, []);

  const lottieInstance = useLottie(
    { animationData: lottieData ?? undefined, loop: true, autoplay: true },
    { width: '100%', height: '100%' },
  );

  return (
    <div className="hidden lg:flex lg:w-[52%] items-center justify-center p-12 relative overflow-hidden bg-gradient-to-br from-primary-50 via-primary-0 to-primary-100">
      {/* Animated gradient blobs */}
      <div className="absolute -top-24 -right-16 w-[420px] h-[420px] bg-gradient-to-br from-primary-200 to-primary-100 opacity-40 blur-3xl animate-blob" />
      <div className="absolute -bottom-32 -left-20 w-[360px] h-[360px] bg-gradient-to-tr from-secondary-200 to-primary-50 opacity-30 blur-3xl animate-blob-slow" />
      <div className="absolute top-[38%] left-[18%] w-60 h-60 bg-gradient-to-r from-primary-100 to-primary-200 opacity-25 blur-2xl animate-blob-mid" />

      {/* Decorative dot grids */}
      <div className="absolute top-14 left-14 grid grid-cols-3 gap-3 opacity-15 pointer-events-none">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary-400" />
        ))}
      </div>
      <div className="absolute bottom-14 right-14 grid grid-cols-3 gap-3 opacity-15 pointer-events-none">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary-400" />
        ))}
      </div>

      {/* Decorative rings */}
      <div className="absolute top-20 right-24 w-20 h-20 rounded-full border-2 border-primary-200/30 pointer-events-none" />
      <div className="absolute bottom-28 left-20 w-12 h-12 rounded-full border-2 border-secondary-300/30 pointer-events-none" />

      <div className="relative z-10 text-center max-w-lg animate-fade-up-delay">
        {/* Lottie Illustration */}
        <div className="w-80 h-80 mx-auto mb-8">
          {lottieData && lottieInstance.View}
        </div>

        <SlideCarousel slides={slides} />
      </div>
    </div>
  );
}
