"use client";

import { Globe, Cpu, Lightbulb } from "lucide-react";
import type { ReactNode } from "react";

/* ─── Types ─── */
interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  accentColor: "cyan" | "violet" | "amber";
  index: number;
}

/* ─── Accent color mapping ─── */
const accentStyles = {
  cyan: {
    iconBg: "bg-accent-cyan/10",
    iconColor: "text-accent-cyan",
    border: "border-accent-cyan/10",
    glow: "shadow-accent-cyan/5",
  },
  violet: {
    iconBg: "bg-accent-violet/10",
    iconColor: "text-accent-violet",
    border: "border-accent-violet/10",
    glow: "shadow-accent-violet/5",
  },
  amber: {
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-400",
    border: "border-amber-500/10",
    glow: "shadow-amber-500/5",
  },
};

/* ─── Stagger delays ─── */
const staggerDelays = [
  "animate-[fadeSlideUp_0.5s_0.1s_ease-out_both]",
  "animate-[fadeSlideUp_0.5s_0.22s_ease-out_both]",
  "animate-[fadeSlideUp_0.5s_0.34s_ease-out_both]",
];

/* ─── Feature Card ─── */
function FeatureCard({
  icon,
  title,
  description,
  accentColor,
  index,
}: FeatureCardProps) {
  const s = accentStyles[accentColor];

  return (
    <div
      className={`glass-card flex gap-4 p-5 ${s.border} shadow-lg ${s.glow} active:scale-[0.98] transition-transform ${staggerDelays[index] ?? ""}`}
    >
      {/* Icon container */}
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${s.iconBg}`}
      >
        <div className={s.iconColor}>{icon}</div>
      </div>

      {/* Content */}
      <div className="min-w-0">
        <h3 className="text-[15px] font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-[13px] leading-relaxed text-muted">
          {description}
        </p>
      </div>
    </div>
  );
}

/* ─── Feature Data ─── */
const features = [
  {
    icon: <Globe className="h-5 w-5" strokeWidth={2} />,
    title: "Zero Download Required",
    description:
      "Launch instantly from any mobile browser. No app store, no storage — just tap and shoot with AI-guided precision.",
    accentColor: "cyan" as const,
  },
  {
    icon: <Cpu className="h-5 w-5" strokeWidth={2} />,
    title: "Real-Time Geometry Tracking",
    description:
      "On-device composition analysis running at 60fps. See the rule-of-thirds, golden ratio, and leading lines — live.",
    accentColor: "violet" as const,
  },
  {
    icon: <Lightbulb className="h-5 w-5" strokeWidth={2} />,
    title: "Pro Lighting Analysis",
    description:
      "Cloud-powered AI context engine evaluates your scene's light quality and suggests exposure adjustments like a digital director.",
    accentColor: "amber" as const,
  },
];

/* ─── Feature Stack Section ─── */
export default function FeatureStack() {
  return (
    <section className="px-5 py-16">
      <div className="mx-auto max-w-xl">
        {/* Section heading */}
        <div className="mb-8 text-center animate-[fadeSlideUp_0.5s_ease-out_both]">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-violet">
            Why It&apos;s Different
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Built for the{" "}
            <span className="text-gradient-cyan">mobile-first</span>{" "}
            photographer
          </h2>
        </div>

        {/* Card stack */}
        <div className="flex flex-col gap-3.5">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
