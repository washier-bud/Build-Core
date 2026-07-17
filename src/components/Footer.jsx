import React from "react";
import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-blue-600">
            <Zap className="w-4 h-4 text-white" fill="white" strokeWidth={2.5} />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-extrabold text-white">Build Core</span>
            <span className="text-[9px] font-semibold tracking-[0.22em] text-sky-300/80">
              ESPORTS SETUPS
            </span>
          </div>
        </div>
        <p className="text-xs text-white/40 text-center">
          © {new Date().getFullYear()} Build Core. Community-driven pro setups. Not affiliated with any
          publisher.
        </p>
        <div className="flex items-center gap-5 text-xs text-white/50">
          <a href="#games" className="hover:text-white transition-colors">Games</a>
          <a href="#gear" className="hover:text-white transition-colors">Gear</a>
          <a href="#builds" className="hover:text-white transition-colors">Builds</a>
        </div>
      </div>
    </footer>
  );
}