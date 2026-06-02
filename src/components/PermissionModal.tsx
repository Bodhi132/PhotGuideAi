"use client";

import { ShieldCheck, Loader2 } from "lucide-react";

interface PermissionModalProps {
  onRequest: () => void;
  isRequesting: boolean;
  error: string | null;
}

export default function PermissionModal({ onRequest, isRequesting, error }: PermissionModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950 text-slate-50 overflow-hidden animate-[fadeIn_0.3s_ease-out_both]">
      {/* Dynamic gradient background */}
      <div className="pointer-events-none absolute inset-0">
         <div className="absolute top-1/4 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-cyan/10 blur-[80px]" />
         <div className="absolute bottom-1/4 left-1/2 h-64 w-64 -translate-x-1/2 translate-y-1/2 rounded-full bg-accent-violet/10 blur-[80px]" />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center p-6 relative z-10">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-cyan/10 border border-accent-cyan/20 mb-8 shadow-lg shadow-accent-cyan/5">
           <ShieldCheck className="h-8 w-8 text-accent-cyan" />
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-center mb-3">
          Camera Access Required
        </h2>
        
        <p className="text-center text-muted mb-10 max-w-sm text-[15px] leading-relaxed">
          We need access to your camera to analyze your frame and provide real-time AR coaching. 
          <br /><br />
          Your video feed stays on your device—only compressed, low-res frames are sent to the AI for analysis.
        </p>

        {error && (
          <div className="mb-6 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400 text-center max-w-sm">
            {error}
          </div>
        )}

        <button
          onClick={onRequest}
          disabled={isRequesting}
          className="group relative flex h-[52px] w-full max-w-[280px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-accent-cyan to-cyan-400 px-8 text-[15px] font-semibold text-slate-950 shadow-lg shadow-accent-cyan/25 active:scale-95 transition-all disabled:opacity-70 disabled:active:scale-100"
        >
          {isRequesting ? (
             <>
               <Loader2 className="h-5 w-5 animate-spin" />
               Waiting for permission...
             </>
          ) : (
             "Enable AI Camera"
          )}
        </button>

        <button
          onClick={() => window.location.reload()}
          className="mt-6 text-sm font-medium text-muted hover:text-slate-200 transition-colors"
        >
          Cancel & Go Back
        </button>
      </div>
    </div>
  );
}
