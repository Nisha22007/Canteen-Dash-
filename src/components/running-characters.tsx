'use client';

import React from 'react';
import Image from 'next/image';

const OGCharacter = ({
  uri,
  speed,
  delay,
  size = 50,
}: {
  uri: string;
  speed: string;
  delay: string;
  size?: number;
}) => {
  return (
    <div
      className="absolute bottom-5 z-10 animate-run-across"
      style={
        {
          animationDuration: speed,
          animationDelay: delay,
        } as React.CSSProperties
      }
    >
      <Image
        src={uri}
        alt="character"
        width={size}
        height={size}
        style={{ objectFit: 'contain' }}
      />
    </div>
  );
};

export default function RunningCharacters() {
  return (
    <div className="relative my-2 h-[100px] w-full overflow-hidden border-b-4 border-black bg-[#5C94FC] z-0 flex flex-col justify-end">
      {/* LINGUINI (LUIGI) */}
      <OGCharacter
        uri="https://pngimg.com/d/mario_PNG55.png" // Luigi Sprite
        speed="4.5s"
        delay="0s"
      />
      
      {/* MARIO */}
      <OGCharacter
        uri="https://pngimg.com/d/mario_PNG125.png" // Mario Sprite
        speed="5.5s"
        delay="1.5s"
      />

      {/* PEACH */}
      <OGCharacter
        uri="https://www.pngplay.com/wp-content/uploads/12/Princess-Peach-8-Bit-PNG-HD-Quality.png"
        speed="7s"
        delay="3s"
      />

      <div className="h-[15px] w-full bg-[#613915]" />
    </div>
  );
}
