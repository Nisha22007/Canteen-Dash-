'use client';

import React from 'react';
import Image from 'next/image';

const MarioChar = ({
  uri,
  speed,
  delay,
  size = 60,
}: {
  uri: string;
  speed: string;
  delay: string;
  size?: number;
}) => {
  return (
    <div
      className="absolute bottom-[5px] z-[100] animate-run-across"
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
        unoptimized
      />
    </div>
  );
};

export default function RunningCharacters() {
  return (
    <div className="relative my-4 h-[100px] w-full overflow-hidden border-b-4 border-black z-[1] flex flex-col justify-end" style={{ backgroundColor: '#3b6bc4'}}>
      {/* LINGUINI (LUIGI) */}
      <MarioChar
        uri="https://www.smashbros.com/assets_v2/img/character/luigi/main.png"
        speed="4s"
        delay="0s"
        size={70}
      />
      
      {/* MARIO */}
      <MarioChar
        uri="https://www.smashbros.com/assets_v2/img/character/mario/main.png"
        speed="6s"
        delay="2s"
        size={65}
      />

      {/* PEACH */}
      <MarioChar
        uri="https://www.smashbros.com/assets_v2/img/character/peach/main.png"
        speed="8s"
        delay="4s"
        size={65}
      />

      <div className="h-[5px] w-full bg-black" />
    </div>
  );
}
