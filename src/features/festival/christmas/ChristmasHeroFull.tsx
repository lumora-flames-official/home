import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

/** Gift box data for procedural pile generation. */
interface GiftBox {
  h: number;
  w: number;
  color: string;
  ribbon: string;
  bow?: boolean;
}

const GIFT_COLORS = [
  { color: 'bg-accent/40', ribbon: 'bg-[#d4a017]/50' },
  { color: 'bg-[#d4a017]/35', ribbon: 'bg-accent/40' },
  { color: 'bg-accent-secondary/35', ribbon: 'bg-[#d4a017]/40' },
  { color: 'bg-accent/30', ribbon: 'bg-accent-secondary/50' },
  { color: 'bg-[#d4a017]/30', ribbon: 'bg-accent-secondary/40' },
  { color: 'bg-accent-secondary/30', ribbon: 'bg-accent/35' },
];

const makeGifts = (count: number, seed: number): GiftBox[] =>
  Array.from({ length: count }, (_, i) => {
    const c = GIFT_COLORS[(i + seed) % GIFT_COLORS.length];
    return {
      h: 8 + ((i * 7 + seed) % 16),
      w: 7 + ((i * 5 + seed) % 10),
      color: c.color,
      ribbon: c.ribbon,
      bow: i % 3 === 0,
    };
  });

const LEFT_GIFTS = makeGifts(12, 0);
const RIGHT_GIFTS = makeGifts(13, 5);

/** Renders a pile of gift boxes. */
const GiftPile: React.FC<{ gifts: GiftBox[]; className: string }> = ({ gifts, className }) => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      gsap.from(ref.current.children, {
        y: 15,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'back.out(1.3)',
        delay: 0.4,
      });
    },
    { scope: ref, dependencies: [] }
  );

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {gifts.map((g, i) => (
        <div
          key={i}
          className={`relative rounded-sm shadow-md ${g.color}`}
          style={{ height: `${g.h * 4}px`, width: `${g.w * 4}px` }}
        >
          <div className={`absolute left-1/2 top-0 h-full w-1.5 -translate-x-1/2 ${g.ribbon}`} />
          {g.bow && (
            <div
              className={`absolute -top-1.5 left-1/2 h-3 -translate-x-1/2 rounded-full ${g.ribbon}`}
              style={{ width: `${g.w * 2.5}px` }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

/** Christmas tree with blinking ornament lights. */
const ChristmasTree: React.FC = () => {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      gsap.to(ref.current.querySelectorAll('.tree-light'), {
        opacity: 0.3,
        stagger: { each: 0.2, repeat: -1, yoyo: true },
        duration: 0.8,
        ease: 'sine.inOut',
      });
    },
    { scope: ref, dependencies: [] }
  );

  return (
    <div className="absolute bottom-0 left-2 sm:left-8 lg:left-16" aria-hidden="true">
      <div className="absolute inset-0 -inset-x-12 rounded-full bg-amber-500/12 blur-3xl" />
      <svg
        ref={ref}
        className="relative h-[75svh] w-auto sm:h-[78svh] lg:h-[82svh]"
        viewBox="0 0 100 180"
        fill="none"
      >
        {/* Tree layers */}
        <polygon points="50,12 22,65 78,65" className="fill-accent-secondary/50" />
        <polygon points="50,35 17,100 83,100" className="fill-accent-secondary/40" />
        <polygon points="50,60 12,140 88,140" className="fill-accent-secondary/30" />
        <rect x="40" y="140" width="20" height="22" rx="2" className="fill-accent-dark/30" />
        {/* Golden star */}
        <polygon
          points="50,4 53,13 62,13 55,19 58,28 50,23 42,28 45,19 38,13 47,13"
          fill="#d4a017"
        />
        {/* Blinking ornament lights — alternating red, gold, green */}
        <circle cx="36" cy="52" r="3" className="tree-light fill-accent" opacity="0.9" />
        <circle cx="62" cy="48" r="2.5" className="tree-light" fill="#d4a017" opacity="0.8" />
        <circle
          cx="50"
          cy="58"
          r="2"
          className="tree-light fill-accent-secondary-hover"
          opacity="0.7"
        />
        <circle
          cx="28"
          cy="78"
          r="3"
          className="tree-light fill-accent-secondary-hover"
          opacity="0.8"
        />
        <circle cx="55" cy="72" r="2.5" className="tree-light" fill="#d4a017" opacity="0.9" />
        <circle cx="70" cy="82" r="2" className="tree-light fill-accent" opacity="0.7" />
        <circle cx="40" cy="88" r="3" className="tree-light fill-accent-hover" opacity="0.8" />
        <circle cx="22" cy="105" r="2.5" className="tree-light" fill="#d4a017" opacity="0.7" />
        <circle cx="50" cy="98" r="3" className="tree-light fill-accent" opacity="0.9" />
        <circle
          cx="72"
          cy="108"
          r="2"
          className="tree-light fill-accent-secondary-hover"
          opacity="0.8"
        />
        <circle cx="35" cy="118" r="2.5" className="tree-light" fill="#d4a017" opacity="0.7" />
        <circle cx="62" cy="122" r="3" className="tree-light fill-accent" opacity="0.8" />
        <circle cx="18" cy="128" r="2" className="tree-light fill-accent-hover" opacity="0.7" />
        <circle cx="78" cy="130" r="2.5" className="tree-light" fill="#d4a017" opacity="0.9" />
        <circle
          cx="45"
          cy="135"
          r="2"
          className="tree-light fill-accent-secondary-hover"
          opacity="0.8"
        />
        {/* Light wire garland draped across tree */}
        <path
          d="M28 70 Q38 62 50 68 Q62 74 72 66"
          fill="none"
          stroke="currentColor"
          className="text-[#d4a017]/40"
          strokeWidth="0.8"
        />
        <path
          d="M20 100 Q35 92 50 98 Q65 104 80 96"
          fill="none"
          stroke="currentColor"
          className="text-[#d4a017]/40"
          strokeWidth="0.8"
        />
        <path
          d="M15 130 Q32 122 50 128 Q68 134 85 126"
          fill="none"
          stroke="currentColor"
          className="text-[#d4a017]/40"
          strokeWidth="0.8"
        />
      </svg>
    </div>
  );
};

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
      className="absolute left-0 top-25 h-16 w-full sm:top-24"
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
          r="7.5"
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
 * Tree with blinking lights, two light wire layers, gift piles on both sides, snowfall.
 */
export const ChristmasHeroFull: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <Snowfall />
    <AnimatedLightWireTop />
    <AnimatedLightWireMid />
    <ChristmasTree />
    {/* Gift pile around tree trunk — left side */}
    <GiftPile
      gifts={LEFT_GIFTS}
      className="absolute bottom-4 left-0 flex flex-wrap items-end gap-1 sm:left-4 lg:left-10"
    />
    {/* Gift pile — right side */}
    <GiftPile
      gifts={RIGHT_GIFTS}
      className="absolute bottom-4 right-2 flex flex-wrap items-end gap-1 sm:right-8 lg:right-16"
    />
  </div>
);
