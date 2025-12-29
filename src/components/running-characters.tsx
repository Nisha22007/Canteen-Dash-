'use client';

import React from 'react';

// URLs for the character spritesheets provided by the user.
const SPRITES = {
  peach: 'https://img.itch.zone/aW1nLzExMTY5ODU0LnBuZw==/original/H6R%2F%2F%2F.png',
  mario: 'https://img.itch.zone/aW1nLzExMTY5ODUyLnBuZw==/original/7yJv5G.png',
  luigi: 'https://img.itch.zone/aW1nLzExMTY5ODUzLnBuZw==/original/0%2F%2F%2F.png',
};

// This component renders a single character with a running sprite animation.
const SpriteCharacter = ({
  char,
  duration,
  delay,
  steps,
}: {
  char: keyof typeof SPRITES;
  duration: string;
  delay: string;
  steps: number;
}) => {
  return (
    <div
      className="absolute bottom-[20px] h-[50px] w-[50px] animate-run-across"
      style={
        {
          backgroundImage: `url(${SPRITES[char]})`,
          backgroundSize: 'auto 100%',
          animationDuration: `${duration}, 0.5s`, // duration for run-across, speed for walk-sprite
          animationDelay: delay,
          animationName: 'run-across, walk-sprite',
          animationTimingFunction: `linear, steps(${steps})`,
          animationIterationCount: 'infinite, infinite',
        } as React.CSSProperties
      }
    />
  );
};

// This is the main component that creates the "lane" for the characters to run in.
// It orchestrates multiple SpriteCharacter components with different settings.
export default function RunningCharacters() {
  return (
    <div className="relative mt-4 mb-4 h-[100px] w-full overflow-hidden border-b-8 border-black bg-[#5C94FC] z-0">
      {/* PEACH - Slower, elegant */}
      <SpriteCharacter char="peach" duration="8s" delay="0s" steps={3} />

      {/* MARIO - The Standard */}
      <SpriteCharacter char="mario" duration="6s" delay="2s" steps={3} />

      {/* LUIGI - Fast scuttle */}
      <SpriteCharacter char="luigi" duration="4.5s" delay="1s" steps={3} />

      {/* THE GROUND */}
      <div className="absolute bottom-0 h-[10px] w-full bg-[#613915]" />
    </div>
  );
}
