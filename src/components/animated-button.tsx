'use client';

import React from 'react';
import { MushroomIcon } from './pixel-icons';

type Sparkle = {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
};

const AnimatedButton = ({ children }: { children: React.ReactNode }) => {
  const [sparkles, setSparkles] = React.useState<Sparkle[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newSparkles: Sparkle[] = Array.from({ length: 12 }).map((_, i) => ({
      id: Date.now() + i,
      x,
      y,
      angle: (i / 12) * 360,
      distance: Math.random() * 50 + 40,
    }));

    setSparkles((prev) => [...prev, ...newSparkles]);

    // Clean up sparkles after animation
    setTimeout(() => {
      setSparkles((currentSparkles) =>
        currentSparkles.filter(
          (sparkle) => !newSparkles.some((s) => s.id === sparkle.id)
        )
      );
    }, 1000);
  };

  return (
    <div
      className="relative inline-block"
      onClick={handleClick}
    >
      {children}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden rounded-md z-10">
        {sparkles.map((sparkle) => (
          <MushroomIcon
            key={sparkle.id}
            className="absolute animate-firework"
            style={{
              left: sparkle.x,
              top: sparkle.y,
              '--angle': `${sparkle.angle}deg`,
              '--distance': `${sparkle.distance}px`,
            } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimatedButton;
