import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Cpu, Mouse, Monitor, Keyboard, Headphones, Gauge, Trophy } from "lucide-react";
import { games, gearRecommendations, pcBuilds } from "@/data/games";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GearBrandIcon from "@/components/GearBrandIcon";

const gearRows = [
  { label: "Mouse", icon: Mouse, rec: gearRecommendations.mouse },
  { label: "Keyboard", icon: Keyboard, rec: gearRecommendations.keyboard },
  { label: "Monitor", icon: Monitor, rec: gearRecommendations.monitor },
  { label: "Headset", icon: Headphones, rec: gearRecommendations.headset },
];

export default function GameDetail() {
  const { slug } = useParams();
  const game = games.find((g) => g.slug === slug);

  if (!game) {
    return (
      <div className="min-h-screen bg-[#050a17] text-white flex flex-col items-center justify-center gap-4">
        <p className="text-white/60">Game not found.</p>
        <Link to="/" className="text-sky-300 hover:text-sky-200">← Back to home</Link>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#050a17] text-white overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className={`absolute top-0 left-0 w-[50%] h-[50%] bg-gradient-to-br ${game.accent} opacity-20 blur-[120px]`} />
        <div className="absolute bottom-0 right-0 w-[50%] h-[50%] bg-gradient-to-tl from-sky-600/15 to-transparent blur-[120px]" />
      </div>

      <Header />

      <main className="pt-24 pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> All games
          </Link>

          {/* Hero */}
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className={`flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${game.accent} text-white font-extrabold text-3xl shadow-xl`}>
              {game.icon}
            </div>
            <div>
              <span className="text-[11px] font-semibold tracking-[0.2em] text-sky-300/80 uppercase">{game.category}</span>
              <h1 className="mt-1 text-4xl sm:text-6xl font-extrabold tracking-tight text-white">{game.name}</h1>
              <p className="mt-2 text-lg text-white/60">{game.tagline}</p>
              <p className="mt-4 max-w-2xl text-white/50 leading-relaxed">{game.description}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard icon={Gauge} label="Target FPS" value={game.fps} />
            <StatCard icon={Trophy} label="Top Rank" value={game.rank} />
            <StatCard icon={Mouse} label="Sensitivity" value="Low" />
            <StatCard icon={Monitor} label="Refresh" value="240Hz+" />
          </div>

          {/* Gear */}
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-6">Recommended Gear</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {gearRows.map(({ label, icon: Icon, rec }) => (
                <a
                  key={label}
                  href={rec.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex items-center gap-4 hover:border-white/25 hover:bg-white/[0.05] transition-all"
                >
                  <GearBrandIcon url={rec.url} FallbackIcon={Icon} containerClass="w-12 h-12 shrink-0" imgClass="w-7 h-7" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-white/40">{label}</div>
                    <div className="text-base font-bold text-white flex items-center gap-1.5">
                      <span className="truncate">{rec.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-sky-300 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </div>
                    <div className="text-sm text-white/50">{rec.detail}</div>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* Build */}
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-sky-300" /> Recommended PC Build
            </h2>
            <div className={`relative rounded-2xl border border-sky-400/30 bg-gradient-to-br ${game.accent} p-[1px]`}>
              <div className="rounded-2xl bg-[#0a1020] p-7">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-xl font-bold text-white">{pcBuilds.tier2.name}</h3>
                  <span className="text-xs font-semibold text-sky-300">{pcBuilds.tier2.target}</span>
                </div>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <BuildField label="CPU" value={pcBuilds.tier2.cpu} />
                  <BuildField label="GPU" value={pcBuilds.tier2.gpu} />
                  <BuildField label="RAM" value={pcBuilds.tier2.ram} />
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <Icon className="w-5 h-5 text-sky-300 mb-3" />
      <div className="text-lg font-bold text-white">{value}</div>
      <div className="text-[11px] uppercase tracking-wider text-white/40">{label}</div>
    </div>
  );
}

function BuildField({ label, value }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-white/40">{label}</div>
      <div className="mt-1 font-medium text-white">{value}</div>
    </div>
  );
}