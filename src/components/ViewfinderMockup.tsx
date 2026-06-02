"use client";

/* ─── AI Suggestion Pill ─── */
interface PillProps {
  label: string;
  x: string;
  y: string;
  animDelay: string;
  color?: "cyan" | "violet" | "amber";
}

const colorMap = {
  cyan: {
    bg: "bg-accent-cyan/15",
    border: "border-accent-cyan/30",
    text: "text-cyan-300",
    dot: "bg-accent-cyan",
  },
  violet: {
    bg: "bg-accent-violet/15",
    border: "border-accent-violet/30",
    text: "text-violet-300",
    dot: "bg-accent-violet",
  },
  amber: {
    bg: "bg-amber-500/15",
    border: "border-amber-500/30",
    text: "text-amber-300",
    dot: "bg-amber-400",
  },
};

function AIPill({ label, x, y, animDelay, color = "cyan" }: PillProps) {
  const c = colorMap[color];
  return (
    <div
      className={`absolute z-20 flex items-center gap-1.5 rounded-full border px-3 py-1.5 backdrop-blur-md animate-[pillFade_6s_ease-in-out_infinite] ${c.bg} ${c.border}`}
      style={{ left: x, top: y, animationDelay: animDelay }}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
      <span className={`text-[10px] font-semibold tracking-wide ${c.text}`}>
        {label}
      </span>
    </div>
  );
}

/* ─── Grid Overlay ─── */
function GridOverlay() {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {/* Rule of thirds — vertical */}
      <div className="absolute left-1/3 top-0 h-full w-px bg-accent-cyan animate-[gridPulse_3s_ease-in-out_infinite]" />
      <div
        className="absolute left-2/3 top-0 h-full w-px bg-accent-cyan animate-[gridPulse_3s_0.5s_ease-in-out_infinite]"
      />
      {/* Rule of thirds — horizontal */}
      <div
        className="absolute left-0 top-1/3 h-px w-full bg-accent-cyan animate-[gridPulse_3s_1s_ease-in-out_infinite]"
      />
      <div
        className="absolute left-0 top-2/3 h-px w-full bg-accent-cyan animate-[gridPulse_3s_1.5s_ease-in-out_infinite]"
      />

      {/* Center crosshair */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-[crosshairPulse_2.5s_ease-in-out_infinite]">
        <div className="relative h-10 w-10">
          <div className="absolute left-0 top-1/2 h-px w-full bg-accent-cyan/50" />
          <div className="absolute left-1/2 top-0 h-full w-px bg-accent-cyan/50" />
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-cyan/60" />
        </div>
      </div>

      {/* Scanning line */}
      <div className="absolute left-0 h-px w-full bg-gradient-to-r from-transparent via-accent-cyan/40 to-transparent animate-[scanline_5s_linear_infinite]" />
    </div>
  );
}

/* ─── Corner Brackets ─── */
function CornerBrackets() {
  const cornerClass = "absolute h-5 w-5 border-accent-cyan/50";
  return (
    <div className="absolute inset-3 z-10 pointer-events-none">
      <div className={`${cornerClass} top-0 left-0 border-t-2 border-l-2`} />
      <div className={`${cornerClass} top-0 right-0 border-t-2 border-r-2`} />
      <div className={`${cornerClass} bottom-0 left-0 border-b-2 border-l-2`} />
      <div
        className={`${cornerClass} bottom-0 right-0 border-b-2 border-r-2`}
      />
    </div>
  );
}

/* ─── Top HUD Bar ─── */
function HUDBar() {
  return (
    <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-2.5 bg-gradient-to-b from-black/60 to-transparent">
      <div className="flex items-center gap-2">
        <div className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse" />
        <span className="text-[10px] font-mono text-white/70 tracking-wider">
          REC
        </span>
      </div>
      <span className="text-[10px] font-mono text-white/50">
        AI • 60 FPS
      </span>
      <span className="text-[10px] font-mono text-accent-cyan/80">
        ƒ/2.8
      </span>
    </div>
  );
}

/* ─── Main Viewfinder Mockup ─── */
export default function ViewfinderMockup() {
  return (
    <div className="mx-auto max-w-[320px]">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/[0.06] bg-slate-900/80 shadow-2xl shadow-black/40">
        {/* Simulated camera feed background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950">
          {/* Subtle "scene" shapes to simulate camera feed */}
          <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-emerald-950/30 to-transparent" />
          <div className="absolute right-6 top-10 h-20 w-14 rounded-lg bg-slate-700/20 rotate-3" />
          <div className="absolute left-8 top-24 h-16 w-24 rounded-xl bg-slate-700/15 -rotate-2" />
          <div className="absolute top-16 left-4 h-32 w-32 rounded-full bg-amber-500/10 blur-2xl animate-[gentlePulse_6s_ease-in-out_infinite]" />
        </div>

        {/* AR Grid Overlay */}
        <GridOverlay />

        {/* Corner Brackets */}
        <CornerBrackets />

        {/* HUD */}
        <HUDBar />

        {/* AI Suggestion Pills */}
        <AIPill label="Move Right →" x="8%" y="45%" animDelay="0s" color="cyan" />
        <AIPill
          label="Lower Brightness"
          x="42%"
          y="62%"
          animDelay="1.5s"
          color="amber"
        />
        <AIPill
          label="Golden Ratio ✓"
          x="12%"
          y="78%"
          animDelay="3s"
          color="violet"
        />

        {/* Bottom composition score */}
        <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-medium text-white/50 uppercase tracking-wider">
                Composition Score
              </p>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-2xl font-bold text-accent-cyan tabular-nums animate-[gentlePulse_2s_ease-in-out_infinite]">
                  87
                </span>
                <span className="text-xs text-white/40">/100</span>
              </div>
            </div>
            <button className="flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-white/80 bg-white/10 backdrop-blur-sm active:scale-90 transition-transform">
              <div className="h-11 w-11 rounded-full bg-white/90" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
