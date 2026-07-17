import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Zap, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Games", href: "#games" },
  { label: "Builds", href: "#builds" },
  { label: "Gear", href: "#gear" },
  { label: "Pro Settings", href: "#settings" },
];

export default function Header() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const handleNav = (e, href) => {
    if (isHome) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="absolute inset-0 bg-[#050a17]/70 backdrop-blur-xl border-b border-white/5" />
      <div className="relative mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 shadow-lg shadow-sky-500/30">
            <Zap className="w-4.5 h-4.5 text-white" fill="white" strokeWidth={2.5} />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-[15px] font-extrabold tracking-tight text-white">Build Core</span>
            <span className="text-[9px] font-semibold tracking-[0.22em] text-sky-300/80">ESPORTS SETUPS</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#games"
          onClick={(e) => handleNav(e, "#games")}
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-sky-400 to-fuchsia-500 shadow-lg shadow-fuchsia-500/20 hover:opacity-90 transition-opacity"
        >
          Explore Setups <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </header>
  );
}