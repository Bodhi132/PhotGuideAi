"use client";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/[0.04] px-5 py-8 animate-[fadeIn_0.5s_ease-out_both]">
      <div className="mx-auto max-w-xl">
        {/* Divider accent */}
        <div className="mx-auto mb-6 h-px w-16 bg-gradient-to-r from-transparent via-accent-cyan/30 to-transparent" />

        {/* Links */}
        <div className="flex items-center justify-center gap-6 text-[12px] text-muted/60">
          <a
            href="#"
            className="active:scale-95 transition-transform"
            aria-label="Terms of Service"
          >
            Terms
          </a>
          <span className="text-white/10">·</span>
          <a
            href="#"
            className="active:scale-95 transition-transform"
            aria-label="Privacy Policy"
          >
            Privacy
          </a>
          <span className="text-white/10">·</span>
          <a
            href="#"
            className="active:scale-95 transition-transform"
            aria-label="Contact support"
          >
            Contact
          </a>
        </div>

        {/* Year */}
        <p className="mt-2 text-center text-[10px] text-muted/25">
          © {new Date().getFullYear()} AI Photography Coach
        </p>
      </div>
    </footer>
  );
}
