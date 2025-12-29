'use client';

import React from 'react';
import Image from 'next/image';

const OGCharacter = ({
  uri,
  speed,
  delay,
  size = 65,
}: {
  uri: string;
  speed: string;
  delay: string;
  size?: number;
}) => {
  return (
    <div
      className="absolute bottom-[5px] z-10 animate-run-across"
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
    <div className="relative my-4 h-[100px] w-full overflow-hidden border-b-4 border-black bg-[#5C94FC] z-0 flex flex-col justify-end">
      {/* LINGUINI (LUIGI) */}
      <OGCharacter
        uri="https://media.tenor.com/7S8Vv1_N_7AAAAAi/luigi-walk.gif"
        speed="4.5s"
        delay="0s"
        size={70}
      />
      
      {/* MARIO */}
      <OGCharacter
        uri="https://media.tenor.com/4D8Y8_S69m0AAAAi/mario-walk.gif"
        speed="6s"
        delay="2s"
        size={60}
      />

      {/* PEACH */}
      <OGCharacter
        uri="https://media.tenor.com/S6G5E8f7mG8AAAAi/princess-peach-walk.gif"
        speed="8s"
        delay="4s"
        size={60}
      />

      <div className="h-[10px] w-full bg-[#3d2616]" />
    </div>
  );
}
