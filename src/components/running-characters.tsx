'use client';

import React from 'react';
import Image from 'next/image';

const MarioRunner = ({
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
      className="absolute bottom-[5px] z-[999] animate-run-across"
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
    <div className="w-full py-[10px]">
        <div className="relative w-full h-[80px] overflow-hidden border-b-4 border-black" style={{backgroundColor: '#5C94FC'}}>
            
            {/* TOAD - Karting fast */}
            <MarioRunner
                uri="https://media.tenor.com/P0X4h6g68dgAAAAi/toad-driving.gif"
                speed={"3.5s"}
                delay={"1s"}
                size={45}
            />

            {/* LINGUINI (LUIGI) */}
            <MarioRunner 
                uri="https://www.mariomayhem.com/downloads/sprites/super_mario_bros_1/smb_luigi_walking.gif" 
                speed={"4.5s"} 
                delay={"0s"} 
            />
            
            {/* MARIO */}
            <MarioRunner 
                uri="https://www.mariomayhem.com/downloads/sprites/super_mario_bros_1/smb_mario_walking.gif" 
                speed={"6s"} 
                delay={"2s"} 
            />

            {/* PEACH */}
            <MarioRunner 
                uri="https://www.mariomayhem.com/downloads/sprites/super_mario_bros_1/smb_princess_peach_walking.gif" 
                speed={"8s"} 
                delay={"4s"} 
            />
            
            <div className="absolute bottom-0 w-full h-[6px]" style={{backgroundColor: '#613915'}} />
        </div>
    </div>
  );
}
