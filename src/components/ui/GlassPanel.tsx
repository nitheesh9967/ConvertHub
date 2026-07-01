import { type ReactNode } from 'react';

type GlassIntensity = 'subtle' | 'panel' | 'heavy' | 'light' | 'medium';

interface GlassPanelProps {
  children: ReactNode;
  intensity?: GlassIntensity;
  className?: string;
  as?: 'div' | 'section' | 'article';
}

const intensityMap: Record<GlassIntensity, string> = {
  subtle:
    'bg-[rgba(255,255,255,0.02)] border-[rgba(255,255,255,0.05)] backdrop-blur-[8px]',
  panel:
    'bg-[rgba(255,255,255,0.04)] border-[rgba(255,255,255,0.08)] backdrop-blur-[16px]',
  heavy:
    'bg-[rgba(255,255,255,0.07)] border-[rgba(255,255,255,0.12)] backdrop-blur-[24px]',
  /* Legacy aliases */
  light:
    'bg-[rgba(255,255,255,0.02)] border-[rgba(255,255,255,0.05)] backdrop-blur-[8px]',
  medium:
    'bg-[rgba(255,255,255,0.04)] border-[rgba(255,255,255,0.08)] backdrop-blur-[16px]',
};

export default function GlassPanel({
  children,
  intensity = 'panel',
  className = '',
  as: Component = 'div',
}: GlassPanelProps) {
  return (
    <Component
      className={`rounded-2xl border ${intensityMap[intensity]} ${className}`}
    >
      {children}
    </Component>
  );
}
