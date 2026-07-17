import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedGames from "@/components/FeaturedGames";
import BuildsSection from "@/components/BuildsSection";
import GearShowcase from "@/components/GearShowcase";
import SettingsSection from "@/components/SettingsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#050a17] text-white overflow-x-hidden">
      {/* Ambient gradient background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute top-0 left-0 w-[60%] h-[60%] bg-gradient-to-br from-sky-600/20 via-cyan-500/5 to-transparent blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[60%] h-[60%] bg-gradient-to-tl from-fuchsia-600/20 via-purple-500/5 to-transparent blur-[120px]" />
      </div>

      <Header />
      <main>
        <Hero />
        <FeaturedGames />
        <BuildsSection />
        <GearShowcase />
        <SettingsSection />
      </main>
      <Footer />
    </div>
  );
}