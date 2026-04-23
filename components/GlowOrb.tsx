'use client';

import React from 'react';

interface GlowOrbProps {
  color?: string;
  size?: string;
  opacity?: number;
  x?: string;
  y?: string;
  blur?: string;
  className?: string;
}

const GlowOrb: React.FC<GlowOrbProps> = ({
  color = '#6366f1',
  size = '300px',
  opacity = 0.15,
  x = '50%',
  y = '50%',
  blur = '100px',
  className = '',
}) => {
  return (
    <div
      className={`absolute pointer-events-none -z-10 ${className}`}
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
        borderRadius: '100%',
        background: color,
        filter: `blur(${blur})`,
        opacity: opacity,
      }}
    />
  );
};

export default GlowOrb;
