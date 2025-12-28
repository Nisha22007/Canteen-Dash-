'use client';

import React, { useState } from 'react';
import { MushroomIcon } from './pixel-icons';
import { cn } from '@/lib/utils';

type Sparkle = {
  id: number;
  x: number;
  y: number;
};

const AnimatedButton = ({ children }: { children: React.ReactNode }) => {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newSparkle: Sparkle = {
      id: Date.now(),
      x,
      y,
    };

    setSparkles((prev) => [...prev, newSparkle]);

    // Clean up sparkle after animation
    setTimeout(() => {
      setSparkles((currentSparkles) =>
        currentSparkles.filter((sparkle) => sparkle.id !== newSparkle.id)
      );
    }, 500);

    // If the child is a button with its own click handler, we might need to manually trigger it.
    // However, since we're using Next.js Links, the navigation will happen automatically.
  };

  return (
    <div
      className="relative inline-block"
      onClick={handleClick}
    >
      {children}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden rounded-md">
        {sparkles.map((sparkle) => (
          <MushroomIcon
            key={sparkle.id}
            className="absolute animate-sparkle"
            style={{
              left: sparkle.x,
              top: sparkle.y,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimatedButton;
