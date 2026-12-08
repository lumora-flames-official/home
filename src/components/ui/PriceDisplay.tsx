import React from 'react';
import { formatPrice } from '../../lib/formatPrice';
import { cn } from '../../lib/utils';

/** Props for {@link PriceDisplay}. */
export interface PriceDisplayProps {
  original: number;
  final: number;
  discountPercent: number | null;
  size?: 'sm' | 'base' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: { price: 'text-sm', original: 'text-xs', badge: 'text-[0.5rem] px-1 py-px' },
  base: { price: 'text-base', original: 'text-sm', badge: 'text-[0.625rem] px-1.5 py-0.5' },
  lg: { price: 'text-3xl', original: 'text-lg', badge: 'text-xs px-2 py-0.5' },
} as const;

/**
 * Renders a product price — single line normally, or struck-through original +
 * discounted price + badge during a sale.
 */
export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  original,
  final,
  discountPercent,
  size = 'base',
  className,
}) => {
  const s = SIZE_CLASSES[size];

  if (!discountPercent) {
    return (
      <span className={cn(s.price, 'font-light tabular-nums', className)}>
        {formatPrice(original)}
      </span>
    );
  }

  return (
    <span className={cn('inline-flex items-baseline gap-2 flex-wrap', className)}>
      <span className={cn(s.price, 'font-semibold tabular-nums text-accent')}>
        {formatPrice(final)}
      </span>
      <span
        className={cn(
          s.original,
          'font-light tabular-nums line-through text-stone-400 dark:text-stone-500'
        )}
      >
        {formatPrice(original)}
      </span>
      <span
        className={cn(
          s.badge,
          'rounded-full font-semibold uppercase tracking-wider bg-accent-secondary/15 text-accent-secondary dark:bg-accent-secondary/20 dark:text-accent-secondary'
        )}
      >
        -{discountPercent}%
      </span>
    </span>
  );
};
