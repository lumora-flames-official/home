import type { FestivalConfig } from './types';

/** Christmas festival — red primary accent, green secondary. */
export const christmasConfig: FestivalConfig = {
  id: 'christmas',
  name: 'Christmas',
  cssClass: 'festival-christmas',
  forceDark: true,
  navbar: {
    decoration: { component: 'santa-cap', position: 'wordmark-trailing' },
  },
  banner: {
    text: 'Festive Sale — 15% to 20% off all candles!',
    ctaText: 'Shop now',
    ctaLink: '/catalog',
  },
  sale: {
    discountPercent: 15,
    seasonalDiscountPercent: 20,
    collections: 'all',
    bannerText: 'Festive Sale — 15% to 20% off all candles!',
    ctaText: 'Shop now',
    ctaLink: '/catalog',
  },
  heroOverride: true,
  heroCopy: {
    eyebrow: 'Christmas Collection',
    headline: ['gifts that', 'glow'],
    highlightLine: 'this Christmas',
  },
};
