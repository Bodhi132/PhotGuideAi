"use client";

import { ExternalLink, ShieldCheck, Aperture } from "lucide-react";
import type { ReactNode } from "react";

/* ─── Types ─── */
interface StepProps {
  stepNumber: number;
  icon: ReactNode;
  title: string;
  subtitle: string;
  delay: string;
}

/* ─── Step Card ─── */
function StepCard({ stepNumber, icon, title, subtitle, delay }: StepProps) {
  return (
    <div className={`relative flex items-start gap-4 ${delay}`}>
      {/* Step number + connector line */}
      <div className="relative flex flex-col items-center">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-cyan to-accent-violet text-sm font-bold text-white shadow-lg shadow-accent-cyan/20">
          {stepNumber}
        </div>
        {/* Connector line (not on last item) */}
        {stepNumber < 3 && (
          <div className="mt-1 h-14 w-px bg-gradient-to-b from-accent-cyan/30 to-transparent" />
        )}
      </div>

      {/* Content */}
      <div className="pt-1.5 pb-6">
        <div className="flex items-center gap-2">
          <div className="text-accent-cyan/70">{icon}</div>
          <h3 className="text-[15px] font-semibold text-foreground">{title}</h3>
        </div>
        <p className="mt-1 text-[13px] leading-relaxed text-muted">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

/* ─── Step Data ─── */
const steps = [
  {
    icon: <ExternalLink className="h-4 w-4" strokeWidth={2} />,
    title: "Open the Web App",
    subtitle:
      "Tap the link — no downloads, no sign-ups. Loads in under 2 seconds on any modern browser.",
    delay: "animate-[fadeSlideRight_0.5s_0.1s_ease-out_both]",
  },
  {
    icon: <ShieldCheck className="h-4 w-4" strokeWidth={2} />,
    title: "Allow Camera Access",
    subtitle:
      "Grant one-time camera permission. Your feed stays on-device — nothing is stored or uploaded.",
    delay: "animate-[fadeSlideRight_0.5s_0.25s_ease-out_both]",
  },
  {
    icon: <Aperture className="h-4 w-4" strokeWidth={2} />,
    title: "Capture the Perfect Shot",
    subtitle:
      "Follow real-time AI overlays for composition, lighting, and framing. Tap to shoot when the score peaks.",
    delay: "animate-[fadeSlideRight_0.5s_0.4s_ease-out_both]",
  },
];

/* ─── Onboarding Steps Section ─── */
export default function OnboardingSteps() {
  return (
    <section className="px-5 py-16">
      <div className="mx-auto max-w-xl">
        {/* Section heading */}
        <div className="mb-10 text-center animate-[fadeSlideUp_0.5s_ease-out_both]">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-cyan">
            How It Works
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Three taps to{" "}
            <span className="text-gradient-violet">pro-level</span> photos
          </h2>
        </div>

        {/* Steps */}
        <div className="ml-2">
          {steps.map((step, i) => (
            <StepCard
              key={step.title}
              stepNumber={i + 1}
              icon={step.icon}
              title={step.title}
              subtitle={step.subtitle}
              delay={step.delay}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex justify-center animate-[fadeSlideUp_0.5s_0.5s_ease-out_both]">
          <button
            id="onboarding-cta-launch"
            className="flex h-12 items-center gap-2 rounded-xl border border-accent-cyan/20 bg-accent-cyan/5 px-6 text-sm font-semibold text-accent-cyan active:scale-95 transition-transform"
          >
            <Aperture className="h-4 w-4" />
            Try It Now — It&apos;s Free
          </button>
        </div>
      </div>
    </section>
  );
}
