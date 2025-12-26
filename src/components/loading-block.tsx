'use client';

export default function LoadingBlock() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
        <div className="relative w-24 h-24 bg-accent border-4 border-black rounded-md animate-question-bounce">
            <div className="absolute inset-0 bg-yellow-300 animate-flash"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-black text-white text-shadow-sm" style={{textShadow: '3px 3px 0 #000'}}>?</span>
            </div>
            {/* Shadow */}
            <div className="absolute top-0 left-0 w-full h-full" style={{boxShadow: 'inset 4px 4px 0px rgba(255,255,255,0.5), inset -4px -4px 0px rgba(0,0,0,0.2)'}}></div>
        </div>
        <p className="text-lg font-semibold text-muted-foreground animate-pulse">Loading Level...</p>
    </div>
  );
}
