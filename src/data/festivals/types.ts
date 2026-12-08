/** Registered festival identifiers. Add new ones here and in the registry. */
export type FestivalId = 'christmas' | 'diwali' | 'holi' | 'navratri';

/** Sale configuration — shared by festivals and standalone sales. */
export interface SaleConfig {
  discountPercent: number;
  /** Higher discount for `exclusive-seasonal-releases`. Falls back to `discountPercent` when absent. */
  seasonalDiscountPercent?: number;
  collections: string[] | 'all';
  bannerText: string;
  ctaText: string;
  ctaLink: string;
}

/** Decoration rendered near the navbar wordmark. */
export interface FestivalNavbarDecoration {
  component: 'santa-cap' | 'diya-lamp' | 'holi-splash' | 'navratri-garba';
  position: 'wordmark-trailing';
}

/** Hero copy overrides for the landing HeroChamber. */
export interface FestivalHeroCopy {
  eyebrow: string;
  headline: string[];
  highlightLine: string;
}

/** Full festival definition — colours live in CSS, everything else here. */
export interface FestivalConfig {
  id: FestivalId;
  name: string;
  /** Class added to `<html>` to activate CSS colour overrides. */
  cssClass: string;
  navbar?: {
    decoration?: FestivalNavbarDecoration;
  };
  banner?: {
    text: string;
    ctaText: string;
    ctaLink: string;
  };
  sale?: SaleConfig;
  heroOverride?: boolean;
  heroCopy?: FestivalHeroCopy;
  /** Lock the site to dark mode and hide the theme toggle. */
  forceDark?: boolean;
}
