import { useContext } from 'react';
import { CartContext } from './cartState';
import type { CartContextValue } from './cartState';

/** Returns the cart context. Must be called within {@link CartProvider}. */
export const useCart = (): CartContextValue => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
