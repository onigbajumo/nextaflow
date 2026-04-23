'use client';

import React from 'react';

interface CyberGridProps {
  color?: string;
  opacity?: number;
  className?: string;
}

const CyberGrid: React.FC<CyberGridProps> = ({
  color = 'rgba(99, 102, 241, 0.2)',
  opacity = 0.5,
  className = '',
}) => {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none -z-10 ${className}`}>
      <div 
        className="absolute bottom-0 left-0 right-0 h-[50%]"
        style={{
          perspective: '500px',
          perspectiveOrigin: '50% 0%',
        }}
      >
        <div 
          className="absolute inset-0"
          style={{
            transform: 'rotateX(60deg)',
            transformOrigin: '50% 0%',
            backgroundImage: `
              linear-gradient(to right, ${color} 1px, transparent 1px),
              linear-gradient(to bottom, ${color} 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            opacity: opacity,
            maskImage: 'linear-gradient(to bottom, transparent, black 40%)',
          }}
        />
      </div>
    </div>
  );
};

export default CyberGrid;
