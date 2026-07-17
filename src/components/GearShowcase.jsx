import React from "react";
import { Cpu, Monitor, Gamepad2, Headphones, Mouse, Square, ArrowUpRight } from "lucide-react";
import { gearRecommendations } from "@/data/games";
import GearBrandIcon from "@/components/GearBrandIcon";

const gear = [
  { key: "mouse", label: "Mouse", icon: Mouse, rec: gearRecommendations.mouse },
  { key: "keyboard", label: "Keyboard", icon: Square, rec: gearRecommendations.keyboard },
  { key: "monitor", label: "Monitor", icon: Monitor, rec: gearRecommendations.monitor },
  { key: "headset", label: "Headset", icon: Headphones, rec: gearRecommendations.headset },
  { key: "mousepad", label: "Mousepad", icon: Square, rec: gearRecommendations.mousepad },
  { key: "controller", label: "Controller", icon: Gamepad2, rec: gearRecommendations.controller },
];

export default function GearShowcase() {
  return (
    <section id="gear" className="relative py-20 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-sky-300/80 mb-3">• PRO GEAR</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            The gear pros actually use.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/50">
            Community-voted peripherals across every category — the baseline for a competitive setup.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {gear.map(({ key, label, icon: Icon, rec }) => (
            <a
              key={key}
              href={rec.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-white/20 hover:bg-white/[0.05] transition-all"
            >
              <div className="flex items-center gap-3">
                <GearBrandIcon url={rec.url} FallbackIcon={Icon} containerClass="w-10 h-10" imgClass="w-6 h-6" />
                <span className="text-xs font-semibold uppercase tracking-wider text-white/40">{label}</span>
                <ArrowUpRight className="w-4 h-4 text-sky-300 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">{rec.name}</h3>
              <p className="mt-1.5 text-sm text-white/50 leading-relaxed">{rec.detail}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}