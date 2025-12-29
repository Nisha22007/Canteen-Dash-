'use client';

const MarioChef = () => (
  <div className="relative w-24 h-32">
    {/* Head */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-20">
      {/* Hat */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-8 bg-white rounded-t-lg pixel-border"></div>
      <div className="absolute top-6 left-1/2 -translate-x-1/2 w-20 h-4 bg-white rounded-md pixel-border"></div>
      {/* Face */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-16 h-10 bg-[#FFDDBB] rounded-b-md pixel-border"></div>
      {/* Eyes */}
      <div className="absolute top-12 left-5 w-4 h-4 bg-white rounded-full pixel-border-sm">
        <div className="w-2 h-2 bg-black rounded-full ml-1 mt-1"></div>
      </div>
      <div className="absolute top-12 right-5 w-4 h-4 bg-white rounded-full pixel-border-sm">
        <div className="w-2 h-2 bg-black rounded-full ml-1 mt-1"></div>
      </div>
       {/* Moustache */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-10 h-4 bg-[#6A3805] rounded-b-md pixel-border-sm"></div>
    </div>
     {/* Body */}
    <div className="absolute top-20 left-1/2 -translate-x-1/2 w-16 h-12 bg-white rounded-md pixel-border">
       {/* Scarf */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-red-600 transform -rotate-45 rounded-sm"></div>
    </div>
     {/* Legs - Animated */}
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-4">
        <div className="absolute bottom-0 w-6 h-4 bg-[#4A4A4A] rounded-b-md pixel-border-sm animate-run-leg-1"></div>
        <div className="absolute bottom-0 w-6 h-4 bg-[#4A4A4A] rounded-b-md pixel-border-sm animate-run-leg-2"></div>
    </div>
  </div>
);

export default function LoadingBlock() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="relative w-32 h-32 animate-hop">
        <MarioChef />
      </div>
      <p className="text-lg font-semibold text-muted-foreground animate-pulse font-pixel">
        Loading Level...
      </p>
    </div>
  );
}
