import { createContext } from 'react';
import type { CatalogProduct } from '../../types/catalog';
import type { CartItem } from '../../types/cart';

export interface CartContextValue {
  items: CartItem[];
  /**
   * Adds a product to the cart, or increments its quantity if it already exists.
   *
   * @param product The candle to add.
   * @param context Display titles for the commission WhatsApp message.
   * @param quantity How many to add (default 1). Capped at 99 total.
   */
  addItem: (
    product: CatalogProduct,
    context: { categoryTitle: string; varietyName: string },
    quantity?: number
  ) => void;
  /** Removes a product from the cart by SKU. */
  removeItem: (sku: string) => void;
  /** Sets a product's quantity to an exact value. qty ≤ 0 removes the item. */
  updateQty: (sku: string, qty: number) => void;
  /** Empties the cart. */
  clear: () => void;
  /** Total number of individual units across all line items. */
  totalCount: number;
  /** Sum of (price × qty) for all items, in whole rupees. */
  totalPrice: number;
  /** Whether the cart drawer is currently open. */
  isOpen: boolean;
  /** Opens the cart drawer. */
  open: () => void;
  /** Closes the cart drawer. */
  close: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);
