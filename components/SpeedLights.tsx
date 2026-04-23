'use client';

import React, { useMemo } from 'react';
import { motion } from 'motion/react';

interface SpeedLightsProps {
  className?: string;
  count?: number;
  highlightColor?: string;
}

const SpeedLights: React.FC<SpeedLightsProps> = ({
  className = '',
  count = 8,
  highlightColor = '#6366f0',
}) => {
  const lines = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      d: `M ${-100 + i * 50} ${200 + i * 20} Q ${400 + i * 20} ${100 - i * 30} ${1200 + i * 100} ${300 + i * 10}`,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 5,
      opacity: 0.1 + Math.random() * 0.3,
      strokeWidth: 1 + Math.random() * 2,
    }));
  }, [count]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none -z-10 ${className}`}>
      <svg className="w-full h-full" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice">
        {lines.map((line) => (
          <g key={line.id}>
            {/* Background path line */}
            <path
              d={line.d}
              stroke="rgba(99, 102, 241, 0.1)"
              strokeWidth={line.strokeWidth}
              fill="none"
            />
            {/* Animated streak */}
            <motion.path
              d={line.d}
              stroke={Math.random() > 0.7 ? highlightColor : '#6366f1'}
              strokeWidth={line.strokeWidth}
              fill="none"
              strokeDasharray="50, 200"
              initial={{ strokeDashoffset: 250 }}
              animate={{ strokeDashoffset: -250 }}
              transition={{
                duration: line.duration,
                repeat: Infinity,
                ease: "linear",
                delay: line.delay,
              }}
              style={{
                filter: 'blur(1px)',
                opacity: line.opacity,
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
};

export default SpeedLights;
