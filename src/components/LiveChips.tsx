"use client";

import { useEffect, useState } from "react";
import s from "./Hero.module.scss";

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

/** Decorative live-looking readout. Pauses when the tab is hidden. */
export default function LiveChips() {
  const [temp, setTemp] = useState(62);
  const [fps, setFps] = useState(141);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setTemp((t) => clamp(t + (Math.random() > 0.5 ? 1 : -1), 58, 67));
      setFps((f) => clamp(f + Math.round((Math.random() - 0.5) * 5), 135, 147));
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <div className={`${s.chip} ${s.chipTemp}`} aria-hidden="true">
        <strong>
          {temp}
          <small> °C</small>
        </strong>
        <span>
          Graphics card
          <b>Safe · limit 83 °C</b>
        </span>
      </div>
      <div className={`${s.chip} ${s.chipFps}`} aria-hidden="true">
        <strong>{fps}</strong>
        <span>
          <b>FPS</b>
          smooth
        </span>
      </div>
    </>
  );
}
