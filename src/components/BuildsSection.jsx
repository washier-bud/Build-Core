import React from "react";
import { pcBuilds } from "@/data/games";

const tiers = [pcBuilds.tier1, pcBuilds.tier2, pcBuilds.tier3];

export default function BuildsSection() {
  return (
    <section id="builds" className="relative py-20 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-sky-300/80 mb-3">• PC BUILDS</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Frames win rounds.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/50">
            Three tiers of competitive PC builds, from a solid 240 FPS baseline to a 500+ FPS pro rig.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {tiers.map((tier, i) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl border p-7 transition-all ${
                i === 1
                  ? "border-sky-400/40 bg-gradient-to-b from-sky-500/[0.08] to-fuchsia-500/[0.05] shadow-2xl shadow-sky-500/10"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              {i === 1 && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white bg-gradient-to-r from-sky-400 to-fuchsia-500">
                  Recommended
                </span>
              )}
              <h3 className="text-xl font-bold text-white">{tier.name}</h3>
              <div className="mt-5 space-y-3 text-sm">
                <Row label="CPU" value={tier.cpu} />
                <Row label="GPU" value={tier.gpu} />
                <Row label="RAM" value={tier.ram} />
              </div>
              <p className="mt-5 text-sm text-white/50 leading-relaxed border-t border-white/10 pt-4">
                {tier.target}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-white/40">{label}</span>
      <span className="text-right font-medium text-white/90">{value}</span>
    </div>
  );
}