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
    <div className="relative my-4 h-[90px] w-full overflow-hidden border-b-4 border-black z-[1] flex flex-col justify-end" style={{ backgroundColor: '#3b6bc4'}}>
      {/* LINGUINI (LUIGI) */}
      <MarioChar 
        uri="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png" 
        speed={"4s"} 
        delay={"0s"} 
        size={60}
      />
      
      {/* MARIO */}
      <MarioChar 
        uri="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png" 
        speed={"5.5s"} 
        delay={"1.5s"} 
        size={60}
      />

      {/* PEACH */}
      <MarioChar 
        uri="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png" 
        speed={"7s"} 
        delay={"3s"} 
        size={60}
      />
      
      <div className="absolute bottom-0 w-full h-[8px]" style={{backgroundColor: '#4d2a15'}} />
    </div>
  );
}
