import { ACTIVE_FESTIVAL } from '../data/festivals';
import { STANDALONE_SALE } from '../data/saleConfig';
import type { CatalogProduct } from '../types/catalog';
import type { SaleConfig } from '../data/festivals/types';

export interface EffectivePrice {
  original: number;
  final: number;
  discountPercent: number | null;
}

/** Resolves which sale applies: festival sale first, standalone sale as fallback. */
function getActiveSale(): SaleConfig | null {
  return ACTIVE_FESTIVAL?.sale ?? STANDALONE_SALE;
}

/**
 * Returns the effective price for a product, applying any active sale discount.
 * Discounts are sitewide or per-collection, never per-SKU — `catalog.json` stays
 * unchanged and the CMS is unaffected.
 */
export function getEffectivePrice(product: CatalogProduct): EffectivePrice {
  const sale = getActiveSale();
  if (!sale) {
    return { original: product.priceInr, final: product.priceInr, discountPercent: null };
  }

  const inScope = sale.collections === 'all' || sale.collections.includes(product.categoryId);
  if (!inScope) {
    return { original: product.priceInr, final: product.priceInr, discountPercent: null };
  }

  const isSeasonal = product.varietyId === 'exclusive-seasonal-releases';
  const percent =
    isSeasonal && sale.seasonalDiscountPercent
      ? sale.seasonalDiscountPercent
      : sale.discountPercent;
  const final = Math.round(product.priceInr * (1 - percent / 100));
  return {
    original: product.priceInr,
    final,
    discountPercent: percent,
  };
}

/** Returns the active sale config, or `null`. */
export { getActiveSale };
