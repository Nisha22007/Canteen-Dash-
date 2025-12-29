'use client';

import React from 'react';
import Image from 'next/image';

const WalkingCharacter = ({
  color,
  speed,
  delay,
}: {
  color: string;
  speed: string;
  delay: string;
}) => {
  return (
    <div
      className="absolute bottom-1 animate-run-across"
      style={
        {
          animationDuration: speed,
          animationDelay: delay,
        } as React.CSSProperties
      }
    >
      <div
        className="w-10 h-10 rounded-sm flex justify-center items-center border border-black"
        style={{ backgroundColor: color }}
      >
        <Image
          src="https://api.iconify.design/pixelarticons:human.svg?color=white"
          alt="character"
          width={30}
          height={30}
        />
      </div>
    </div>
  );
};

export default function RunningCharacters() {
  return (
    <div className="relative my-2 h-[80px] w-full overflow-hidden border-b-4 border-[#3d2616] bg-[#3b6bc4] z-0">
      <WalkingCharacter color="#FFC0CB" speed="7s" delay="0s" />
      <WalkingCharacter color="#E52521" speed="5s" delay="2s" />
      <WalkingCharacter color="#43B047" speed="4s" delay="1s" />
      <div className="absolute bottom-0 w-full h-1 bg-black" />
    </div>
  );
}
