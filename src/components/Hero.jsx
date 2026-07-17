import React from "react";
import { ArrowRight, GitCompare } from "lucide-react";

const stats = [
  { value: "12+", label: "Esports Titles" },
  { value: "300+", label: "Pro Settings" },
  { value: "95%", label: "Match Winrate", bolt: true },
];

export default function Hero() {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden">
      {/* Ambient grid */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.25) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 75%)",
        }}
      />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-r from-sky-500/30 via-cyan-400/10 to-fuchsia-500/30 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <p className="text-[11px] font-semibold tracking-[0.28em] text-sky-300/90 mb-6">
          THE DEFINITIVE ESPORTS SETUP GUIDE
        </p>

        <h1 className="font-extrabold tracking-tight leading-[0.95]">
          <span className="block text-4xl sm:text-6xl lg:text-7xl text-white">Find the Best Gaming</span>
          <span className="block text-5xl sm:text-7xl lg:text-8xl bg-gradient-to-r from-sky-400 via-cyan-300 to-cyan-200 bg-clip-text text-transparent my-1">
            Setup
          </span>
          <span className="block text-4xl sm:text-6xl lg:text-7xl bg-gradient-to-r from-cyan-300 to-fuchsia-500 bg-clip-text text-transparent">
            for Every Esport
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base sm:text-lg text-white/60 leading-relaxed">
          Discover pro-level peripherals, PCs, monitors, settings, and gear recommendations used by top
          players across every competitive game.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#games"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#games")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-sky-400 to-fuchsia-500 shadow-lg shadow-fuchsia-500/25 hover:scale-[1.02] active:scale-95 transition-transform"
          >
            Explore Setups <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#gear"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#gear")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white/90 border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] transition-colors"
          >
            <GitCompare className="w-4 h-4" /> Compare Gear
          </a>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-3 sm:gap-5 max-w-2xl mx-auto">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm px-4 py-6 sm:px-6"
            >
              <div className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                {s.value}
                {s.bolt && <span className="text-yellow-400 align-middle"> ⚡</span>}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-white/50">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}