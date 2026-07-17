import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { gameIconUrl } from "@/data/games";

export default function GameCard({ game }) {
  const [iconError, setIconError] = useState(false);
  return (
    <Link
      to={`/game/${game.slug}`}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] hover:-translate-y-1"
    >
      <div
        className={`absolute -top-20 -right-20 w-48 h-48 rounded-full bg-gradient-to-br ${game.accent} opacity-20 blur-3xl group-hover:opacity-40 transition-opacity`}
      />

      <div className="relative flex items-start justify-between">
        <div
          className={`flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${game.accent} text-white font-extrabold text-lg shadow-lg overflow-hidden`}
        >
          {iconError ? (
            <span>{game.icon}</span>
          ) : (
            <img
              src={gameIconUrl(game.slug)}
              alt={game.name}
              loading="lazy"
              className="w-8 h-8 object-contain drop-shadow"
              onError={() => setIconError(true)}
            />
          )}
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-white/40 px-2 py-1 rounded-full border border-white/10">
          {game.category}
        </span>
      </div>

      <h3 className="relative mt-5 text-xl font-bold text-white">{game.name}</h3>
      <p className="relative text-xs font-medium text-sky-300/80">{game.tagline}</p>
      <p className="relative mt-3 text-sm text-white/50 leading-relaxed line-clamp-2">{game.description}</p>

      <div className="relative mt-5 flex items-center gap-4">
        <div>
          <div className="text-base font-bold text-white">{game.fps}</div>
          <div className="text-[10px] uppercase tracking-wider text-white/40">Target FPS</div>
        </div>
        <div className="h-8 w-px bg-white/10" />
        <div>
          <div className="text-base font-bold text-white">{game.rank}</div>
          <div className="text-[10px] uppercase tracking-wider text-white/40">Top Rank</div>
        </div>
      </div>

      <div className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 group-hover:text-sky-200 transition-colors">
        View Best Setup
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}