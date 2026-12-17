import React from 'react';
import { ResponsivePicture } from './ResponsivePicture';

interface MonogramJKProps {
  className?: string;
  size?: number;
  showFrame?: boolean;
  label?: string;
}

export const MonogramJK: React.FC<MonogramJKProps> = ({
  className = '',
  size = 44,
  showFrame = true,
  label = 'Joseph Kouamé — KAIROS STUDIO',
}) => {
  const radius = Math.max(8, Math.round(size * 0.22));

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: `${radius}px`,
        padding: showFrame ? '1.5px' : '0px',
        background: showFrame
          ? 'linear-gradient(135deg, var(--accent-1) 0%, var(--accent-2) 55%, var(--accent-3) 100%)'
          : 'transparent',
      }}
    >
      <span
        className="block h-full w-full overflow-hidden bg-white"
        style={{ borderRadius: `${Math.max(6, radius - 1.5)}px` }}
      >
        <ResponsivePicture
          assetId="founder-joseph-portrait"
          fallbackUrl="media/images/founder-joseph-portrait-320w.webp"
          alt={label}
          priority
          sizes={`${Math.max(64, size * 2)}px`}
          className="h-full w-full"
          imgClassName="h-full w-full object-cover object-top"
        />
      </span>
    </span>
  );
};
