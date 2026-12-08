import React, { lazy, Suspense, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useDeviceCapability } from '../../../hooks/useDeviceCapability';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

const ChristmasHeroFull = lazy(() =>
  import('./ChristmasHeroFull').then((m) => ({ default: m.ChristmasHeroFull }))
);

/** Static light wire — the subtle tier's decoration. */
const LightWire: React.FC<{ animate: boolean }> = ({ animate }) => {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!animate || !ref.current) return;
      const bulbs = ref.current.querySelectorAll('.bulb');
      gsap.to(bulbs, {
        opacity: 0.4,
        stagger: { each: 0.3, repeat: -1, yoyo: true },
        duration: 0.8,
        ease: 'sine.inOut',
      });
    },
    { scope: ref, dependencies: [animate] }
  );

  return (
    <svg
      ref={ref}
      className="absolute left-0 top-6 h-12 w-full sm:top-10"
      viewBox="0 0 1200 48"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 8 Q150 32 300 12 Q450 -4 600 16 Q750 36 900 10 Q1050 -8 1200 14"
        fill="none"
        stroke="currentColor"
        className="text-accent-secondary/40"
        strokeWidth="1.5"
      />
      {[100, 220, 360, 480, 600, 720, 840, 960, 1100].map((x, i) => (
        <circle
          key={x}
          className={`bulb ${i % 2 === 0 ? 'fill-accent' : 'fill-accent-secondary'}`}
          cx={x}
          cy={12 + Math.sin(x / 150) * 8}
          r="4"
          opacity="0.8"
        />
      ))}
    </svg>
  );
};

/** Gift boxes — slightly larger than before. */
const Presents: React.FC = () => (
  <div
    className="absolute bottom-8 right-4 flex items-end gap-2 opacity-70 sm:right-10"
    aria-hidden="true"
  >
    <div className="relative h-10 w-8 rounded-sm bg-accent/35 shadow-sm">
      <div className="mx-auto h-full w-1.5 bg-accent-secondary/50" />
    </div>
    <div className="relative h-14 w-11 rounded-sm bg-accent-secondary/35 shadow-sm">
      <div className="mx-auto h-full w-1.5 bg-accent/50" />
    </div>
    <div className="relative h-8 w-7 rounded-sm bg-accent/25 shadow-sm">
      <div className="mx-auto h-full w-1 bg-accent-secondary/40" />
    </div>
  </div>
);

/** Lightweight snowfall for subtle tier — fewer particles. */
const SubtleSnow: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
    {Array.from({ length: 15 }, (_, i) => (
      <div
        key={i}
        className="absolute h-1.5 w-1.5 rounded-full bg-white/50"
        style={{
          left: `${(i * 7.1 + 3) % 100}%`,
          top: `${(i * 6.3) % 100}%`,
          animation: `snowfall ${5 + (i % 4)}s linear infinite`,
          animationDelay: `${(i * 0.4) % 4}s`,
        }}
      />
    ))}
    <style>{`
      @keyframes snowfall {
        0% { transform: translateY(-10px) translateX(0); opacity: 0; }
        10% { opacity: 0.6; }
        90% { opacity: 0.3; }
        100% { transform: translateY(100vh) translateX(20px); opacity: 0; }
      }
    `}</style>
  </div>
);

/**
 * Christmas decorative overlay for the HeroChamber.
 * - **High-end**: Full scene with tree, animated lights, presents, particles.
 * - **Low-end / reduced motion**: Static lights + presents + subtle snow.
 */
export const ChristmasHeroOverlay: React.FC = () => {
  const tier = useDeviceCapability();
  const reducedMotion = useReducedMotion();

  if (tier === 'high') {
    return (
      <Suspense fallback={<SubtleLayer animate={false} />}>
        <ChristmasHeroFull />
      </Suspense>
    );
  }

  return <SubtleLayer animate={!reducedMotion} />;
};

const SubtleLayer: React.FC<{ animate: boolean }> = ({ animate }) => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <SubtleSnow />
    <LightWire animate={animate} />
    <Presents />
  </div>
);
