import React from "react";
import GameCard from "@/components/GameCard";
import { games } from "@/data/games";

export default function FeaturedGames() {
  return (
    <section id="games" className="relative py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-sky-300/80 mb-3">
            • FEATURED GAMES
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Every major esport, dialed in.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/50">
            Curated setups, pro settings, and PC builds for the games that matter — tested by the
            community, trusted by pros.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {games.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      </div>
    </section>
  );
}