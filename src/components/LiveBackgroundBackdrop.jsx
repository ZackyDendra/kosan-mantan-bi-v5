"use client";

import { useState, useEffect } from "react";
import { HERO_BG_PHOTOS } from "../lib/fallbackData";

export default function LiveBackgroundBackdrop() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_BG_PHOTOS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {HERO_BG_PHOTOS.map((photo, idx) => {
        const isActive = idx === activeIdx;
        return (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.label}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
              isActive ? "opacity-100 scale-105" : "opacity-0 scale-100"
            }`}
          />
        );
      })}
    </div>
  );
}