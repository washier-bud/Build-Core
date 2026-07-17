import React, { useState } from "react";
import { brandIconUrl } from "@/data/games";

export default function GearBrandIcon({
  url,
  FallbackIcon,
  containerClass = "w-10 h-10",
  imgClass = "w-6 h-6",
}) {
  const [error, setError] = useState(false);
  const src = brandIconUrl(url);
  return (
    <span
      className={`flex items-center justify-center rounded-lg bg-gradient-to-br from-sky-400/20 to-fuchsia-500/20 border border-white/10 overflow-hidden ${containerClass}`}
    >
      {error || !src ? (
        <FallbackIcon className={`${imgClass} text-sky-300`} />
      ) : (
        <img
          src={src}
          alt="brand logo"
          loading="lazy"
          className={`${imgClass} object-contain`}
          onError={() => setError(true)}
        />
      )}
    </span>
  );
}