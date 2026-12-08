import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

/** Christmas tree — tall, nearly reaching the navbar. Warm glow behind it. */
const ChristmasTree: React.FC = () => (
  <div className="absolute bottom-0 left-2 sm:left-8 lg:left-16" aria-hidden="true">
    {/* Warm radial glow behind tree */}
    <div className="absolute inset-0 -inset-x-12 rounded-full bg-amber-500/12 blur-3xl" />
    <svg
      className="relative h-[75svh] w-auto sm:h-[78svh] lg:h-[82svh]"
      viewBox="0 0 100 180"
      fill="none"
    >
      <polygon points="50,12 22,65 78,65" className="fill-accent-secondary/50" />
      <polygon points="50,35 17,100 83,100" className="fill-accent-secondary/40" />
      <polygon points="50,60 12,140 88,140" className="fill-accent-secondary/30" />
      <rect x="40" y="140" width="20" height="22" rx="2" className="fill-accent-dark/30" />
      {/* Golden star */}
      <polygon points="50,4 53,13 62,13 55,19 58,28 50,23 42,28 45,19 38,13 47,13" fill="#d4a017" />
      {/* Ornaments — mixed red, green, gold */}
      <circle cx="36" cy="55" r="3" className="fill-accent" opacity="0.7" />
      <circle cx="64" cy="50" r="2.5" fill="#d4a017" opacity="0.7" />
      <circle cx="30" cy="85" r="3" className="fill-accent-secondary-hover" opacity="0.5" />
      <circle cx="68" cy="80" r="2.5" fill="#d4a017" opacity="0.6" />
      <circle cx="50" cy="72" r="3" className="fill-accent-hover" opacity="0.7" />
      <circle cx="25" cy="118" r="3.5" fill="#d4a017" opacity="0.5" />
      <circle cx="72" cy="112" r="3" className="fill-accent-secondary-hover" opacity="0.5" />
      <circle cx="45" cy="130" r="3" className="fill-accent" opacity="0.6" />
      <circle cx="58" cy="95" r="2.5" fill="#d4a017" opacity="0.6" />
    </svg>
  </div>
);

/** Full-width light wire with twinkling — positioned at top. */
const AnimatedLightWireTop: React.FC = () => {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      gsap.to(ref.current.querySelectorAll('.bulb'), {
        opacity: 0.3,
        stagger: { each: 0.2, repeat: -1, yoyo: true },
        duration: 1,
        ease: 'sine.inOut',
      });
    },
    { scope: ref, dependencies: [] }
  );

  return (
    <svg
      ref={ref}
      className="absolute left-0 top-4 h-16 w-full sm:top-8"
      viewBox="0 0 1600 64"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 10 Q200 42 400 14 Q600 -8 800 20 Q1000 44 1200 8 Q1400 -6 1600 18"
        fill="none"
        stroke="currentColor"
        className="text-accent-secondary/30"
        strokeWidth="1.5"
      />
      {[80, 200, 320, 440, 560, 680, 800, 920, 1040, 1160, 1280, 1400, 1520].map((x, i) => (
        <circle
          key={x}
          className={`bulb ${i % 3 === 0 ? 'fill-accent' : i % 3 === 1 ? 'fill-accent-secondary' : 'fill-accent-hover'}`}
          cx={x}
          cy={14 + Math.sin(x / 200) * 10}
          r="4.5"
          opacity="0.9"
        />
      ))}
    </svg>
  );
};

/** Second light wire behind the title area. */
const AnimatedLightWireMid: React.FC = () => {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      gsap.to(ref.current.querySelectorAll('.bulb'), {
        opacity: 0.35,
        stagger: { each: 0.25, repeat: -1, yoyo: true },
        duration: 1.2,
        ease: 'sine.inOut',
        delay: 0.5,
      });
    },
    { scope: ref, dependencies: [] }
  );

  return (
    <svg
      ref={ref}
      className="absolute left-0 top-[30%] h-16 w-full"
      viewBox="0 0 1600 64"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 32 Q300 8 600 36 Q900 56 1200 24 Q1400 12 1600 40"
        fill="none"
        stroke="currentColor"
        className="text-accent-secondary/20"
        strokeWidth="1"
      />
      {[120, 300, 500, 700, 900, 1100, 1300, 1480].map((x, i) => (
        <circle
          key={x}
          className={`bulb ${i % 2 === 0 ? 'fill-accent' : 'fill-accent-secondary'}`}
          cx={x}
          cy={30 + Math.sin(x / 250) * 12}
          r="3.5"
          opacity="0.7"
        />
      ))}
    </svg>
  );
};

/** Gift boxes — red, green, and golden. */
const PresentsCluster: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      gsap.from(ref.current.children, {
        y: 20,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'back.out(1.5)',
        delay: 0.5,
      });
    },
    { scope: ref, dependencies: [] }
  );

  return (
    <div
      ref={ref}
      className="absolute bottom-8 right-4 flex items-end gap-2 sm:right-12 sm:gap-3 lg:right-20"
      aria-hidden="true"
    >
      {/* Red gift */}
      <div className="relative h-14 w-11 rounded-sm bg-accent/40 shadow-lg">
        <div className="mx-auto h-full w-2 bg-[#d4a017]/50" />
        <div className="absolute -top-2 left-1/2 h-4 w-7 -translate-x-1/2 rounded-full bg-accent/50" />
      </div>
      {/* Golden gift — large */}
      <div className="relative h-20 w-16 rounded-sm bg-[#d4a017]/35 shadow-lg">
        <div className="mx-auto h-full w-2 bg-accent/40" />
        <div className="absolute -top-2 left-1/2 h-4 w-9 -translate-x-1/2 rounded-full bg-[#d4a017]/50" />
      </div>
      {/* Green gift — small */}
      <div className="relative h-10 w-9 rounded-sm bg-accent-secondary/35 shadow-lg">
        <div className="mx-auto h-full w-1.5 bg-[#d4a017]/40" />
      </div>
      {/* Golden gift — medium */}
      <div className="relative h-16 w-13 rounded-sm bg-[#d4a017]/30 shadow-lg">
        <div className="mx-auto h-full w-2 bg-accent-secondary/40" />
        <div className="absolute -top-2 left-1/2 h-4 w-8 -translate-x-1/2 rounded-full bg-[#d4a017]/40" />
      </div>
      {/* Red gift — tiny */}
      <div className="relative h-8 w-7 rounded-sm bg-accent/30 shadow-lg">
        <div className="mx-auto h-full w-1 bg-[#d4a017]/50" />
      </div>
    </div>
  );
};

/** Snowfall — brighter particles against dark background. */
const Snowfall: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
    {Array.from({ length: 35 }, (_, i) => (
      <div
        key={i}
        className="absolute rounded-full bg-white/60"
        style={{
          width: `${2 + (i % 3)}px`,
          height: `${2 + (i % 3)}px`,
          left: `${(i * 2.9 + 1) % 100}%`,
          top: `${(i * 3.7) % 100}%`,
          animation: `snowfall ${4 + (i % 5)}s linear infinite`,
          animationDelay: `${(i * 0.2) % 4}s`,
        }}
      />
    ))}
    <style>{`
      @keyframes snowfall {
        0% { transform: translateY(-10px) translateX(0); opacity: 0; }
        10% { opacity: 0.7; }
        90% { opacity: 0.4; }
        100% { transform: translateY(100vh) translateX(30px); opacity: 0; }
      }
    `}</style>
  </div>
);

/**
 * Full Christmas hero scene for high-end devices.
 * Tall tree with warm glow, two light wire layers, golden+red+green gifts, snowfall.
 */
export const ChristmasHeroFull: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <Snowfall />
    <AnimatedLightWireTop />
    <AnimatedLightWireMid />
    <ChristmasTree />
    <PresentsCluster />
  </div>
);
