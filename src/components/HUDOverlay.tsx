"use client";

import { BrainCircuit, Grid3X3, Zap, ZapOff, RefreshCcw, Camera } from "lucide-react";

interface HUDOverlayProps {
  suggestion: string;
  showGrid: boolean;
  onToggleGrid: () => void;
  isAIPaused: boolean;
  onToggleAI: () => void;
  onToggleCamera: () => void;
  hasTorch: boolean;
  isTorchOn: boolean;
  onToggleTorch: () => void;
}

export default function HUDOverlay({
  suggestion,
  showGrid,
  onToggleGrid,
  isAIPaused,
  onToggleAI,
  onToggleCamera,
  hasTorch,
  isTorchOn,
  onToggleTorch,
}: HUDOverlayProps) {
  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      {/* ─── AR Grid Overlay ─── */}
      {showGrid && (
        <div className="absolute inset-0 transition-opacity duration-300">
          {/* Rule of thirds — vertical */}
          <div className="absolute left-1/3 top-0 h-full w-px bg-accent-cyan/30" />
          <div className="absolute left-2/3 top-0 h-full w-px bg-accent-cyan/30" />
          {/* Rule of thirds — horizontal */}
          <div className="absolute left-0 top-1/3 h-px w-full bg-accent-cyan/30" />
          <div className="absolute left-0 top-2/3 h-px w-full bg-accent-cyan/30" />
          
          {/* Center crosshair */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative h-12 w-12 opacity-50">
              <div className="absolute left-0 top-1/2 h-px w-full bg-accent-cyan" />
              <div className="absolute left-1/2 top-0 h-full w-px bg-accent-cyan" />
              <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-cyan" />
            </div>
          </div>
        </div>
      )}

      {/* ─── Corner Brackets ─── */}
      <div className="absolute inset-6">
        <div className="absolute top-0 left-0 h-6 w-6 border-t-2 border-l-2 border-accent-cyan/60" />
        <div className="absolute top-0 right-0 h-6 w-6 border-t-2 border-r-2 border-accent-cyan/60" />
        <div className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-accent-cyan/60" />
        <div className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-accent-cyan/60" />
      </div>

      {/* ─── Top HUD Bar ─── */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-4 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-2">
          {!isAIPaused && <div className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse" />}
          <span className={`text-xs font-mono tracking-widest font-semibold shadow-black drop-shadow-md ${isAIPaused ? 'text-white/40' : 'text-white/80'}`}>
            {isAIPaused ? 'AI PAUSED' : 'LIVE AI'}
          </span>
        </div>
        <span className="text-xs font-mono text-accent-cyan font-semibold shadow-black drop-shadow-md">
          PRO MODE
        </span>
      </div>

      {/* ─── AI Suggestion Display ─── */}
      {!isAIPaused && (
        <div className="absolute top-1/4 left-0 right-0 flex justify-center">
           {/* The key on the suggestion forces re-animation when it changes */}
           <div 
             key={suggestion} 
             className="rounded-full border border-accent-cyan/40 bg-slate-900/60 backdrop-blur-md px-6 py-3 shadow-lg shadow-accent-cyan/10 animate-[fadeSlideDown_0.4s_ease-out_both]"
           >
              <div className="flex items-center gap-2.5">
                 <span className="flex h-2 w-2 rounded-full bg-accent-cyan animate-pulse" />
                 <span className="text-sm font-semibold tracking-wide text-cyan-50">
                   {suggestion}
                 </span>
              </div>
           </div>
        </div>
      )}

      {/* ─── Side Toolbar (Controls) ─── */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 pointer-events-auto">
        <button 
          onClick={onToggleCamera}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white active:scale-90 transition-all hover:bg-black/60"
          aria-label="Switch Camera"
        >
          <RefreshCcw className="h-5 w-5" />
        </button>

        {hasTorch && (
          <button 
            onClick={onToggleTorch}
            className={`flex h-12 w-12 items-center justify-center rounded-full backdrop-blur-md border active:scale-90 transition-all ${isTorchOn ? 'bg-amber-500/20 border-amber-500/50 text-amber-400' : 'bg-black/40 border-white/10 text-white hover:bg-black/60'}`}
            aria-label="Toggle Flash"
          >
            {isTorchOn ? <Zap className="h-5 w-5 fill-amber-400" /> : <ZapOff className="h-5 w-5" />}
          </button>
        )}

        <button 
          onClick={onToggleGrid}
          className={`flex h-12 w-12 items-center justify-center rounded-full backdrop-blur-md border active:scale-90 transition-all ${showGrid ? 'bg-accent-cyan/20 border-accent-cyan/50 text-accent-cyan' : 'bg-black/40 border-white/10 text-white hover:bg-black/60'}`}
          aria-label="Toggle Grid"
        >
          <Grid3X3 className="h-5 w-5" />
        </button>

        <button 
          onClick={onToggleAI}
          className={`flex h-12 w-12 items-center justify-center rounded-full backdrop-blur-md border active:scale-90 transition-all ${!isAIPaused ? 'bg-accent-violet/20 border-accent-violet/50 text-accent-violet' : 'bg-black/40 border-white/10 text-white/50 hover:bg-black/60'}`}
          aria-label="Toggle AI Coach"
        >
          <BrainCircuit className="h-5 w-5" />
        </button>
      </div>

      {/* ─── Bottom Controls ─── */}
      <div className="absolute bottom-0 left-0 right-0 pb-12 pt-20 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-auto">
        <div className="flex justify-center">
          <button className="flex h-20 w-20 items-center justify-center rounded-full border-[4px] border-white/80 bg-transparent active:scale-90 transition-transform">
            <div className="h-16 w-16 rounded-full bg-white/90 flex items-center justify-center">
              <Camera className="h-6 w-6 text-black/80" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
