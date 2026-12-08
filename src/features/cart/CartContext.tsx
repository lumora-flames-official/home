import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { CatalogProduct } from '../../types/catalog';
import type { CartItem, PersistedCartItem } from '../../types/cart';
import { getProductBySku } from '../../data/catalog';
import { getEffectivePrice } from '../../lib/pricing';
import { CartContext } from './cartState';

const STORAGE_KEY = 'lumora-cart';

/**
 * Reads the slim persisted records from localStorage, then hydrates each one
 * against the current catalog. Products that no longer exist (delisted, SKU
 * removed) are silently dropped — they would render as blank rows and break
 * the WhatsApp message.
 */
function readStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const persisted = JSON.parse(raw) as PersistedCartItem[];
    const hydrated: CartItem[] = [];

    for (const entry of persisted) {
      // Legacy format stored the full product object. Detect and migrate.
      const sku = entry.sku ?? (entry as unknown as { product?: { sku?: string } }).product?.sku;
      if (!sku) continue;

      const product = getProductBySku(sku);
      if (!product) continue;

      hydrated.push({
        product,
        quantity: Math.min(Math.max(entry.quantity ?? 1, 1), 99),
        categoryTitle: entry.categoryTitle ?? '',
        varietyName: entry.varietyName ?? '',
      });
    }

    return hydrated;
  } catch {
    return [];
  }
}

/** Strips hydrated items down to the slim shape that belongs in localStorage. */
function toPersistedItems(items: CartItem[]): PersistedCartItem[] {
  return items.map((i) => ({
    sku: i.product.sku,
    quantity: i.quantity,
    categoryTitle: i.categoryTitle,
    varietyName: i.varietyName,
  }));
}

/** Provides cart state and the open/close toggle for {@link CartDrawer}. */
export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(readStorage);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toPersistedItems(items)));
  }, [items]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setItems(readStorage());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const addItem = useCallback(
    (
      product: CatalogProduct,
      context: { categoryTitle: string; varietyName: string },
      quantity = 1
    ) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.product.sku === product.sku);
        if (existing) {
          return prev.map((i) =>
            i.product.sku === product.sku
              ? { ...i, quantity: Math.min(i.quantity + quantity, 99) }
              : i
          );
        }
        return [...prev, { product, quantity: Math.min(quantity, 99), ...context }];
      });
    },
    []
  );

  const removeItem = useCallback((sku: string) => {
    setItems((prev) => prev.filter((i) => i.product.sku !== sku));
  }, []);

  const updateQty = useCallback((sku: string, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.product.sku !== sku));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.product.sku === sku ? { ...i, quantity: Math.min(qty, 99) } : i))
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce(
    (sum, i) => sum + getEffectivePrice(i.product).final * i.quantity,
    0
  );

  const value = useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      updateQty,
      clear,
      totalCount,
      totalPrice,
      isOpen,
      open,
      close,
    }),
    [items, addItem, removeItem, updateQty, clear, totalCount, totalPrice, isOpen, open, close]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
