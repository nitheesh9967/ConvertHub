'use client';

import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { motion, useSpring } from 'framer-motion';
import Link from 'next/link';

interface MagneticButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  href?: string;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
}

const sizeClasses: Record<string, string> = {
  sm: 'px-5 py-2 text-[11px] tracking-[0.08em] rounded-lg',
  md: 'px-7 py-3 text-[12px] tracking-[0.1em] rounded-xl',
  lg: 'px-9 py-4 text-[13px] tracking-[0.1em] rounded-xl',
};

const variantClasses: Record<string, string> = {
  primary:
    'bg-[#C8A96B] text-[#0B0B0B] hover:bg-[#DFC899] transition-all duration-500',
  secondary:
    'bg-[rgba(255,255,255,0.04)] backdrop-blur-md text-[#F6F2EB] border border-[rgba(255,255,255,0.08)] hover:bg-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.14)] transition-all duration-500',
  outline:
    'bg-transparent text-[#C8A96B] border border-[#C8A96B]/40 hover:border-[#C8A96B] hover:bg-[#C8A96B]/10 transition-all duration-500',
};

export default function MagneticButton({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  className = '',
  type = 'button',
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.25;
    const deltaY = (e.clientY - centerY) * 0.25;
    x.set(deltaX);
    y.set(deltaY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const glowStyle =
    isHovered && variant === 'primary'
      ? 'shadow-[0_0_30px_rgba(200,169,107,0.35)]'
      : '';

  const buttonClasses = `
    relative inline-flex items-center justify-center gap-2
    font-[family-name:var(--font-inter)] font-medium uppercase
    ${sizeClasses[size]} ${variantClasses[variant]}
    ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
    ${glowStyle}
    ${className}
  `.trim();

  const content = (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={buttonClasses} aria-label={ariaLabel}>
          {children}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={buttonClasses}
          aria-label={ariaLabel}
        >
          {children}
        </button>
      )}
    </motion.div>
  );

  return content;
}
