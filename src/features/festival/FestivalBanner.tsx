import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useFestival } from '../../context';
import { getActiveSale } from '../../lib/pricing';

/** Height of the marquee bar in px. Used to push the navbar down. */
const BANNER_HEIGHT = 30;

/**
 * Fixed promotional marquee at the very top of the viewport.
 * Sets `--festival-banner-h` on `<html>` so the navbar can offset itself.
 * Returns `null` when nothing to announce.
 */
export const FestivalBanner: React.FC = () => {
  const { festival } = useFestival();
  const sale = getActiveSale();

  const banner = festival?.banner;
  const saleBanner = sale
    ? { text: sale.bannerText, ctaText: sale.ctaText, ctaLink: sale.ctaLink }
    : null;

  const display = banner ?? saleBanner;

  useEffect(() => {
    if (!display) return;
    document.documentElement.style.setProperty('--festival-banner-h', `${(BANNER_HEIGHT)-11}px`);
    return () => {
      document.documentElement.style.removeProperty('--festival-banner-h');
    };
  }, [display]);

  if (!display) return null;

  const marqueeText = `✦ ${display.text} ✦ ${display.ctaText} ✦`;
  const repeats = Array.from({ length: 6 }, (_, i) => i);

  return (
    <div
      className="fixed left-0 right-0 top-0 z-[55] overflow-hidden bg-accent-secondary/90 backdrop-blur-sm"
      style={{ height: BANNER_HEIGHT }}
    >
      <Link
        to={display.ctaLink}
        className="group flex h-full items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-inset"
      >
        <div className="flex animate-marquee whitespace-nowrap">
          {repeats.map((i) => (
            <span
              key={i}
              className="mx-8 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/90 group-hover:text-white sm:text-xs"
            >
              {marqueeText}
            </span>
          ))}
        </div>
      </Link>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </div>
  );
};
