import React from "react";

const settings = [
  { label: "eDPI Range", value: "200 – 400", note: "Low sensitivity for precision aim." },
  { label: "Polling Rate", value: "1000 – 4000 Hz", note: "Lower input latency at high rates." },
  { label: "Refresh Rate", value: "240 – 360 Hz", note: "Competitive minimum for tactical FPS." },
  { label: "FOV", value: "103 – 110", note: "Maximize peripheral awareness." },
];

export default function SettingsSection() {
  return (
    <section id="settings" className="relative py-20 border-t border-white/5">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-sky-300/80 mb-3">• PRO SETTINGS</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Settings that win duels.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/50">
            The averaged, community-verified ranges the pros actually run — not arbitrary numbers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {settings.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex items-center justify-between gap-4"
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-white/40">{s.label}</div>
                <div className="mt-1 text-2xl font-extrabold bg-gradient-to-r from-sky-300 to-cyan-200 bg-clip-text text-transparent">
                  {s.value}
                </div>
              </div>
              <p className="text-sm text-white/50 text-right max-w-[40%]">{s.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}