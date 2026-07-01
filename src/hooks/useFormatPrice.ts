'use client';

import { useCallback } from 'react';

/**
 * Formats a price value into Indian Rupee notation.
 * - ≥ 1 Crore → ₹X.XX Cr
 * - ≥ 1 Lakh  → ₹X.X Lakh
 * - Below     → ₹X,XX,XXX (Indian locale)
 */
export function formatPrice(price: number): string {
  if (price >= 10_000_000) {
    return `₹${(price / 10_000_000).toFixed(2)} Cr`;
  }
  if (price >= 100_000) {
    return `₹${(price / 100_000).toFixed(1)} Lakh`;
  }
  return `₹${price.toLocaleString('en-IN')}`;
}

/**
 * Formats price per square yard in a compact form.
 * - ≥ 1 Lakh → ₹X.X L/sq yd
 * - ≥ 1000   → ₹XX,XXX/sq yd
 */
export function formatPricePerSqYd(pricePerSqYd: number): string {
  if (pricePerSqYd >= 100_000) {
    return `₹${(pricePerSqYd / 100_000).toFixed(1)}L/sq yd`;
  }
  if (pricePerSqYd >= 1_000) {
    return `₹${pricePerSqYd.toLocaleString('en-IN')}/sq yd`;
  }
  return `₹${pricePerSqYd}/sq yd`;
}

/**
 * Formats area with appropriate unit suffix.
 */
export function formatArea(area: number, unit: 'sqyd' | 'sqft' | 'acre'): string {
  const unitLabels: Record<string, string> = {
    sqyd: 'sq yd',
    sqft: 'sq ft',
    acre: area === 1 ? 'acre' : 'acres',
  };
  return `${area.toLocaleString('en-IN')} ${unitLabels[unit] ?? unit}`;
}

/**
 * React hook that returns memoized price formatting functions.
 */
export function useFormatPrice() {
  const format = useCallback((price: number) => formatPrice(price), []);
  const formatPerSqYd = useCallback((price: number) => formatPricePerSqYd(price), []);
  const formatAreaValue = useCallback(
    (area: number, unit: 'sqyd' | 'sqft' | 'acre') => formatArea(area, unit),
    []
  );

  return {
    formatPrice: format,
    formatPricePerSqYd: formatPerSqYd,
    formatArea: formatAreaValue,
  };
}
