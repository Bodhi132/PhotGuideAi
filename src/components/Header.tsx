"use client";

import { Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full animate-[fadeSlideDown_0.5s_ease-out_both]">
      <div className="glass-card rounded-none border-x-0 border-t-0">
        <div className="mx-auto flex h-14 max-w-xl items-center justify-between px-5">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-cyan to-accent-violet overflow-hidden">
              <img src="/logo.png" alt="Logo" className="h-full w-full object-cover" />
              <div className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-accent-cyan animate-pulse" />
            </div>
            <span className="text-sm font-semibold tracking-tight text-foreground">
              AI Photo Coach
            </span>
          </div>

          {/* Action Button */}
          <button
            className="flex h-9 items-center gap-1.5 rounded-full bg-accent-cyan/10 px-4 text-xs font-medium text-accent-cyan border border-accent-cyan/20 active:scale-95 transition-transform"
            aria-label="Get early access"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Early Access</span>
          </button>
        </div>
      </div>
    </header>
  );
}
