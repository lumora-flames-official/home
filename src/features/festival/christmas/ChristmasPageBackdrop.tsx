import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

/** Twinkling light wire for page backgrounds. */
const PageLightWire: React.FC<{ top: string; animate: boolean }> = ({ top, animate }) => {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!animate || !ref.current) return;
      const bulbs = ref.current.querySelectorAll('.bulb');
      gsap.to(bulbs, {
        opacity: 0.3,
        stagger: { each: 0.3, repeat: -1, yoyo: true },
        duration: 1.2,
        ease: 'sine.inOut',
      });
    },
    { scope: ref, dependencies: [animate] }
  );

  return (
    <svg
      ref={ref}
      className="absolute left-0 h-10 w-full"
      style={{ top }}
      viewBox="0 0 1600 40"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 20 Q200 6 400 22 Q600 34 800 16 Q1000 4 1200 24 Q1400 32 1600 14"
        fill="none"
        stroke="currentColor"
        className="text-accent-secondary/15"
        strokeWidth="1"
      />
      {[100, 280, 460, 640, 820, 1000, 1180, 1360, 1540].map((x, i) => (
        <circle
          key={x}
          className={`bulb ${i % 2 === 0 ? 'fill-accent/60' : 'fill-accent-secondary/60'}`}
          cx={x}
          cy={18 + Math.sin(x / 200) * 8}
          r="3"
        />
      ))}
    </svg>
  );
};

/** Tree silhouette for page backgrounds — smaller than hero tree. */
const BackgroundTree: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <svg
    className={`absolute bottom-0 h-[35svh] w-auto opacity-15 sm:h-[45svh] lg:h-[50svh] ${side === 'left' ? 'left-0' : 'right-0'}`}
    viewBox="0 0 80 140"
    fill="none"
    aria-hidden="true"
  >
    <polygon points="40,5 15,50 65,50" className="fill-accent-secondary" />
    <polygon points="40,25 10,80 70,80" className="fill-accent-secondary" />
    <polygon points="40,50 5,115 75,115" className="fill-accent-secondary" />
    <rect x="32" y="115" width="16" height="15" rx="2" className="fill-accent-dark/40" />
    <polygon
      points="40,0 42,6 48,6 44,10 45,16 40,13 35,16 36,10 32,6 38,6"
      className="fill-accent"
    />
  </svg>
);

/** Subtle snowfall for page backgrounds. */
const PageSnow: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
    {Array.from({ length: 20 }, (_, i) => (
      <div
        key={i}
        className="absolute h-1 w-1 rounded-full bg-white/30"
        style={{
          left: `${(i * 5.3 + 2) % 100}%`,
          top: `${(i * 4.9) % 100}%`,
          animation: `snowfall ${6 + (i % 5)}s linear infinite`,
          animationDelay: `${(i * 0.3) % 5}s`,
        }}
      />
    ))}
    <style>{`
      @keyframes snowfall {
        0% { transform: translateY(-10px) translateX(0); opacity: 0; }
        10% { opacity: 0.5; }
        90% { opacity: 0.2; }
        100% { transform: translateY(100vh) translateX(25px); opacity: 0; }
      }
    `}</style>
  </div>
);

/**
 * Christmas background layer for content pages (Collections, Catalog).
 * Snow, light wires, and tree silhouettes. All pointer-events-none.
 */
export const ChristmasPageBackdrop: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <PageSnow />
      <PageLightWire top="8%" animate={!reducedMotion} />
      <PageLightWire top="45%" animate={!reducedMotion} />
      <PageLightWire top="80%" animate={!reducedMotion} />
      <BackgroundTree side="left" />
      <BackgroundTree side="right" />
    </div>
  );
};
