"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { tour } from "@/content/app";
import s from "./Tour.module.scss";

export default function Tour() {
  const [i, setI] = useState(0);
  const [light, setLight] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = tour[i];

  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + tour.length) % tour.length;
    setI(n);
    tabs.current[n]?.focus();
  };

  return (
    <section id="tour" className="section section-light" aria-labelledby="tour-title">
      <div className={`container ${s.wrap}`}>
        <div className={s.head} data-reveal>
          <span className="eyebrow" style={{ color: "var(--blue)" }}>
            The app, screen by screen
          </span>
          <h2 id="tour-title" className="h2">
            Five screens. <span className="it" style={{ color: "var(--blue)" }}>One calm routine.</span>
          </h2>
        </div>

        <div className={s.layout} data-reveal>
          <div className={s.side}>
            <div className={s.tabs} role="tablist" aria-label="App screens" aria-orientation="vertical" onKeyDown={onKey}>
              {tour.map((t, n) => (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabs.current[n] = el;
                  }}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={n === i}
                  aria-controls="tour-panel"
                  tabIndex={n === i ? 0 : -1}
                  className={s.tab}
                  onClick={() => setI(n)}
                >
                  <span className="eyebrow">0{n + 1}</span>
                  {t.label}
                </button>
              ))}
            </div>
            <div className={s.theme} role="group" aria-label="Screenshot theme">
              <button type="button" aria-pressed={!light} onClick={() => setLight(false)}>
                Dark
              </button>
              <button type="button" aria-pressed={light} onClick={() => setLight(true)}>
                Light
              </button>
            </div>
          </div>

          <div id="tour-panel" role="tabpanel" aria-labelledby={`tab-${cur.id}`} className={s.panel}>
            <div className={s.frame}>
              {tour.map((t, n) => (
                <div key={t.id} className={s.shot} data-on={n === i}>
                  <Image
                    src={light ? t.light : t.dark}
                    alt={t.alt}
                    width={t.w}
                    height={t.h}
                    sizes="(min-width: 1200px) 860px, 92vw"
                    loading={n === 0 ? "eager" : "lazy"}
                  />
                </div>
              ))}
            </div>
            <div className={s.info} key={cur.id}>
              <div>
                <h3>{cur.title}</h3>
                <p>{cur.body}</p>
              </div>
              <ul>
                {cur.points.map((p) => (
                  <li key={p}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <p className={s.note}>Every number on these screens is sample data from the design.</p>
      </div>
    </section>
  );
}
