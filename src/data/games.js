export const games = [
  {
    slug: "valorant",
    name: "Valorant",
    tagline: "5v5 Tactical FPS",
    category: "Tactical FPS",
    description: "Precision-based tactical shooter where crisp aim and low input latency decide every duel.",
    fps: "400+ FPS",
    rank: "Radiant",
    accent: "from-rose-500 to-red-600",
    icon: "V",
  },
  {
    slug: "counter-strike-2",
    name: "Counter-Strike 2",
    tagline: "The definitive tactical FPS",
    category: "Tactical FPS",
    description: "The gold standard for competitive shooters — reaction speed, spray control, and setup dialed in.",
    fps: "500+ FPS",
    rank: "Global Elite",
    accent: "from-amber-400 to-orange-600",
    icon: "C2",
  },
  {
    slug: "fortnite",
    name: "Fortnite",
    tagline: "Build. Battle. Win.",
    category: "BR Building",
    description: "Fast-paced building shooter — needs frame consistency and razor sharp mouse tracking.",
    fps: "360+ FPS",
    rank: "Unreal",
    accent: "from-violet-500 to-purple-600",
    icon: "F",
  },
  {
    slug: "apex-legends",
    name: "Apex Legends",
    tagline: "Hero-based Battle Royale",
    category: "BR FPS",
    description: "Movement-driven BR with heavy CPU load — high refresh rate and stable frametimes matter.",
    fps: "240+ FPS",
    rank: "Apex Predator",
    accent: "from-red-500 to-rose-700",
    icon: "AL",
  },
  {
    slug: "call-of-duty",
    name: "Call of Duty",
    tagline: "Warzone & Multiplayer",
    category: "FPS BR",
    description: "Modern Warfare engine is demanding — GPU-heavy and rewards ultra-low input lag setups.",
    fps: "240+ FPS",
    rank: "Iridescent",
    accent: "from-emerald-500 to-teal-600",
    icon: "Co",
  },
  {
    slug: "rainbow-six-siege",
    name: "Rainbow Six Siege",
    tagline: "Tactical Breach Shooter",
    category: "Tactical FPS",
    description: "Slow, methodical, precise. Prioritize consistent frametimes and crystal-clear audio.",
    fps: "360+ FPS",
    rank: "Champion",
    accent: "from-blue-500 to-indigo-600",
    icon: "RS",
  },
  {
    slug: "league-of-legends",
    name: "League of Legends",
    tagline: "Iconic MOBA",
    category: "MOBA Strategy",
    description: "Ability precision and crisp click feedback — a great mouse and low-latency monitor are king.",
    fps: "240+ FPS",
    rank: "Challenger",
    accent: "from-cyan-400 to-blue-600",
    icon: "Lo",
  },
  {
    slug: "dota-2",
    name: "Dota 2",
    tagline: "The deep MOBA",
    category: "MOBA Strategy",
    description: "Long matches, tons of information — comfort and a great monitor are essentials.",
    fps: "240+ FPS",
    rank: "Immortal",
    accent: "from-red-600 to-rose-800",
    icon: "D2",
  },
  {
    slug: "rocket-league",
    name: "Rocket League",
    tagline: "Cars. Soccer. Skill.",
    category: "Sports Skill",
    description: "Rewards ultra-high framerates and low input latency more than raw graphical fidelity.",
    fps: "360+ FPS",
    rank: "Supersonic Legend",
    accent: "from-sky-400 to-blue-600",
    icon: "RL",
  },
  {
    slug: "overwatch-2",
    name: "Overwatch 2",
    tagline: "Hero Shooter",
    category: "FPS Hero",
    description: "Ability-heavy hero shooter — display responsiveness and consistent aim matter most.",
    fps: "360+ FPS",
    rank: "Top 500",
    accent: "from-orange-400 to-amber-600",
    icon: "O2",
  },
  {
    slug: "marvel-rivals",
    name: "Marvel Rivals",
    tagline: "6v6 Hero Shooter",
    category: "Hero FPS",
    description: "UE5-powered hero shooter — GPU-hungry, benefits from DLSS/FSR and a strong GPU.",
    fps: "240+ FPS",
    rank: "Grandmaster",
    accent: "from-yellow-400 to-amber-600",
    icon: "MR",
  },
  {
    slug: "pubg",
    name: "PUBG",
    tagline: "Battle Royale Classic",
    category: "BR FPS",
    description: "The original BR — long sightlines and quick TTK reward high refresh rate and clean audio.",
    fps: "240+ FPS",
    rank: "Conqueror",
    accent: "from-yellow-500 to-orange-700",
    icon: "P",
  },
];

export const gameIconDomains = {
  valorant: "playvalorant.com",
  "counter-strike-2": "counter-strike.net",
  fortnite: "fortnite.com",
  "apex-legends": "ea.com",
  "call-of-duty": "callofduty.com",
  "rainbow-six-siege": "rainbow6.ubisoft.com",
  "league-of-legends": "leagueoflegends.com",
  "dota-2": "dota2.com",
  "rocket-league": "rocketleague.com",
  "overwatch-2": "overwatch.blizzard.com",
  "marvel-rivals": "marvelrivals.com",
  pubg: "pubg.com",
};

export const gameIconUrl = (slug) =>
  `https://www.google.com/s2/favicons?domain=${gameIconDomains[slug] || ""}&sz=128`;

export const brandIconUrl = (url) => {
  try {
    const host = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${host}&sz=128`;
  } catch {
    return "";
  }
};

export const gearRecommendations = {
  mouse: { name: "Logitech G Pro X Superlight 2", detail: "60g ultra-light, 4K Hz polling, flawless sensor.", url: "https://www.logitechg.com/en-us/shop/p/pro-x2-superlight-wireless-mouse" },
  keyboard: { name: "Wooting 60HE+", detail: "Hall-effect switches, Rapid Trigger, best-in-class for FPS.", url: "https://wooting.io/wooting-60he" },
  monitor: { name: "BenQ Zowie XL2566K", detail: "360Hz DyAc⁺ — the competitive standard for tactical FPS.", url: "https://zowie.benq.com/en-me/monitor/xl2566k.html" },
  headset: { name: "HyperX Cloud III Wireless", detail: "Comfortable for long sessions, clear directional audio.", url: "https://row.hyperx.com/products/hyperx-cloud-iii-wireless-gaming-headset" },
  mousepad: { name: "Artisan Hayate Otsu", detail: "Balanced glide & control, pro-favorite cloth surface.", url: "https://artisan-jp.com/global/fx-hayate-otsu" },
  controller: { name: "Scuf Reflex Pro", detail: "Tournament-legal, back paddles for remap flexibility.", url: "https://www.scufgaming.com/us/en/c/ps5/reflex" },
};

export const pcBuilds = {
  tier1: {
    name: "240 FPS Baseline",
    cpu: "AMD Ryzen 5 7600",
    gpu: "NVIDIA RTX 4060",
    ram: "32GB DDR5 6000MHz",
    target: "Stable 240 FPS in most esports titles.",
  },
  tier2: {
    name: "360 FPS Competitor",
    cpu: "AMD Ryzen 7 7800X3D",
    gpu: "NVIDIA RTX 4070 Super",
    ram: "32GB DDR5 6000MHz",
    target: "360+ FPS in tactical shooters with headroom.",
  },
  tier3: {
    name: "500+ FPS Pro",
    cpu: "AMD Ryzen 7 9800X3D",
    gpu: "NVIDIA RTX 4080 Super",
    ram: "32GB DDR5 6400MHz",
    target: "500+ FPS in CS2 / Valorant, future-proofed.",
  },
};