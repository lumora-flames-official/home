import type { SaleConfig } from './festivals/types';

// export interface SaleConfig {
//   discountPercent: 15,
//   collections: 'all', // or ['bespoke-personalized', 'container-jar']
//   bannerText: '15% off this weekend!',
//   ctaText: 'Shop now',
//   ctaLink: '/catalog',
// }
/**
 * Standalone sale — runs without a festival theme.
 * replace null with object {
 *  discountPercent: 15,
 *  collections: 'all',        // or ['bespoke-personalized', 'container-jar']
 *  bannerText: '15% off this weekend!',
 *  ctaText: 'Shop now',
 *  ctaLink: '/catalog',
 * };
 * Set to `null` when no sale is active.
 * If a festival also defines a sale, the festival sale takes priority.
 */
export const STANDALONE_SALE: SaleConfig | null = null;
