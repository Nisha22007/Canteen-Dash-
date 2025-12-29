'use client';

import React from 'react';
import Image from 'next/image';

const MarioRunner = ({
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
    <div className="relative my-4 h-[90px] w-full overflow-hidden border-b-4 border-black z-[1] flex flex-col justify-end" style={{ backgroundColor: '#3b6bc4'}}>
      {/* LINGUINI (LUIGI) */}
      <MarioRunner 
        uri="https://api.iconify.design/pixelarticons:human-run.svg?color=%2343b047" 
        speed={"4.5s"} 
        delay={"0s"} 
        size={60}
      />
      
      {/* MARIO */}
      <MarioRunner 
        uri="https://api.iconify.design/pixelarticons:human-run.svg?color=%23e52521" 
        speed={"6s"} 
        delay={"2s"} 
        size={60}
      />

      {/* PEACH */}
      <MarioRunner 
        uri="https://api.iconify.design/pixelarticons:human-run.svg?color=%23ffc0cb" 
        speed={"8s"} 
        delay={"4s"} 
        size={60}
      />
      
      <div className="absolute bottom-0 w-full h-[6px]" style={{backgroundColor: '#613915'}} />
    </div>
  );
}
