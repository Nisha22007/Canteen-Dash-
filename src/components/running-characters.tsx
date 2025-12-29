'use client';

import React from 'react';

const Character = ({ color, animationDuration, animationDelay }: { color: string; animationDuration: string; animationDelay: string }) => {
    const bodyColor = color === 'red' ? 'bg-red-500' : color === 'green' ? 'bg-green-500' : 'bg-pink-400';
    const hatColor = color === 'red' ? 'bg-red-500' : color === 'green' ? 'bg-green-500' : 'bg-pink-400';
    const overallsColor = color === 'red' ? 'bg-blue-500' : color === 'green' ? 'bg-blue-500' : 'bg-pink-600';
    const hairColor = color === 'peach' ? 'bg-yellow-400' : 'bg-yellow-800';

    return (
        <div 
            className="absolute bottom-1 w-12 h-14" 
            style={{ 
                animation: `run-across ${animationDuration} linear infinite`,
                animationDelay,
            }}
        >
            {/* Head */}
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 rounded-sm ${hairColor}`}></div>
            <div className={`absolute top-1 left-1/2 -translate-x-1/2 w-10 h-3 ${hatColor} pixel-border-sm rounded-t-sm`}></div>
            <div className={`absolute top-3 left-1/2 -translate-x-1/2 w-8 h-6 bg-yellow-200 rounded-b-sm pixel-border-sm`}></div>
            {/* Eyes */}
            <div className="absolute top-4 left-3 w-1 h-2 bg-black rounded-full"></div>
            <div className="absolute top-4 right-3 w-1 h-2 bg-black rounded-full"></div>

            {/* Body */}
            <div className={`absolute top-8 left-1/2 -translate-x-1/2 w-8 h-6 ${bodyColor} rounded-t-sm pixel-border-sm`}></div>
            <div className={`absolute top-9 left-1/2 -translate-x-1/2 w-10 h-4 ${overallsColor} rounded-sm pixel-border-sm`}></div>
            
            {/* Arms */}
            <div className={`absolute top-9 left-0 w-2 h-4 ${bodyColor} animate-run-leg-2 pixel-border-sm`} style={{ animationDuration: '0.4s' }}></div>
            <div className={`absolute top-9 right-0 w-2 h-4 ${bodyColor} animate-run-leg-1 pixel-border-sm`} style={{ animationDuration: '0.4s' }}></div>

            {/* Legs */}
            <div className={`absolute bottom-0 left-1 w-3 h-2 bg-yellow-800 animate-run-leg-1 pixel-border-sm`}></div>
            <div className={`absolute bottom-0 right-1 w-3 h-2 bg-yellow-800 animate-run-leg-2 pixel-border-sm`}></div>
        </div>
    );
};


export default function RunningCharacters() {
  return (
    <div className="w-full h-20 bg-blue-400 border-b-8 border-yellow-800 overflow-hidden relative mt-4 mb-4 z-0">
        <Character color="red" animationDuration="6s" animationDelay="0s" />
        <Character color="green" animationDuration="5.5s" animationDelay="1.5s" />
        <Character color="peach" animationDuration="6.5s" animationDelay="3s" />
    </div>
  );
}
