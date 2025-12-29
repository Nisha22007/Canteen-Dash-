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
      className="absolute bottom-[8px] z-10 animate-run-across"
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
    <div className="relative my-2 h-[90px] w-full overflow-hidden border-b-[3px] border-black bg-[#5C94FC] z-0 flex flex-col justify-end">
      {/* LINGUINI (LUIGI) */}
      <OGCharacter
        uri="https://piskel-imgstore-b.appspot.com/img/8627376c-9407-11e8-883a-796594241e75.gif"
        speed="4s"
        delay="0s"
        size={55}
      />
      
      {/* MARIO */}
      <OGCharacter
        uri="https://i.gifer.com/PYh.gif"
        speed="5.5s"
        delay="2s"
        size={50}
      />

      {/* PEACH */}
      <OGCharacter
        uri="https://media.tenor.com/S6G5E8f7mG8AAAAi/princess-peach-walk.gif"
        speed="7s"
        delay="4s"
        size={50}
      />

      <div className="h-[10px] w-full bg-[#613915]" />
    </div>
  );
}
