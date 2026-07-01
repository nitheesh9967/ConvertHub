'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';

interface ScrollAnimationOptions {
  once?: boolean;
  margin?: string;
  amount?: 'some' | 'all' | number;
}

export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const { once = true, margin = '-100px', amount = 'some' } = options;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: margin as `${number}px`, amount });

  return { ref, isInView };
}
