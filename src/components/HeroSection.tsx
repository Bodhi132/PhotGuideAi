"use client";

import ViewfinderMockup from "./ViewfinderMockup";

export default function HeroSection({ onLaunch }: { onLaunch: () => void }) {
  return (
    <section className="relative overflow-hidden px-5 pb-10 pt-12">
      {/* Background gradient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-accent-cyan/5 blur-[80px]" />
        <div className="absolute top-48 right-0 h-32 w-32 rounded-full bg-accent-violet/4 blur-[60px]" />
      </div>

      <div className="relative mx-auto max-w-xl">
        {/* Badge */}
        <div className="mb-6 flex justify-center animate-[fadeSlideUp_0.5s_0.2s_ease-out_both]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-cyan/20 bg-accent-cyan/5 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-accent-cyan uppercase">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-cyan opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-cyan" />
            </span>
            Now in Beta
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-center text-[2rem] font-bold leading-[1.15] tracking-tight sm:text-4xl animate-[fadeSlideUp_0.6s_0.35s_ease-out_both]">
          Your Personal AI{" "}
          <span className="text-gradient-mixed">Director of Photography.</span>
        </h1>

        {/* Sub-headline */}
        <p className="mx-auto mt-4 max-w-sm text-center text-[15px] leading-relaxed text-muted animate-[fadeSlideUp_0.5s_0.5s_ease-out_both]">
          Real-time photographic guidance powered by on-device AI. Launch from
          your browser — zero downloads, zero friction.
        </p>

        {/* CTA */}
        <div className="mt-8 flex justify-center animate-[fadeSlideUp_0.5s_0.65s_ease-out_both]">
          <button
            id="hero-cta-launch"
            onClick={onLaunch}
            className="group relative flex h-[52px] items-center gap-2.5 rounded-2xl bg-gradient-to-r from-accent-cyan to-cyan-400 px-8 text-[15px] font-semibold text-slate-950 shadow-lg shadow-accent-cyan/25 active:scale-95 active:shadow-accent-cyan/40 transition-all"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            Launch Free Camera
          </button>
        </div>

        {/* Feature Preview — Viewfinder Mockup */}
        <div className="mt-10 animate-[fadeScaleUp_0.7s_0.85s_ease-out_both]">
          <ViewfinderMockup />
        </div>
      </div>
    </section>
  );
}
