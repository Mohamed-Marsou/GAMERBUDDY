"use client";

import Image from "next/image";
import { useState } from "react";
import { buddies, moods, type Buddy } from "@/content/app";
import s from "./BuddyMoods.module.scss";

export default function BuddyMoods() {
  const [i, setI] = useState(0);
  const [who, setWho] = useState<Buddy>("volt");
  const m = moods[i];
  const b = buddies.find((x) => x.id === who)!;

  return (
    <section id="buddy" className="section section-dark" aria-labelledby="buddy-title">
      <div className={`container ${s.wrap}`}>
        <div className={s.head} data-reveal>
          <span className="eyebrow" style={{ color: "var(--pink)" }}>
            Your buddy
          </span>
          <h2 id="buddy-title" className="h2">
            One core, cut by your PC&apos;s heartbeat. <span className="it" style={{ color: "var(--pink)" }}>The cut tells you the mood.</span>
          </h2>
        </div>
        <div className={s.grid} data-reveal>
          <div className={`card-dark ${s.stage}`} style={{ borderColor: m.color }} aria-live="polite">
            <div key={`${who}-${m.id}`} className={s.pop}>
              <Image src={`/images/buddy-${who}-${m.id}.webp`} alt={`${b.name}, ${m.name.toLowerCase()}`} width={512} height={512} className={s.buddy} />
            </div>
            <b>{m.name}</b>
            <p className={s.when}>{m.when}</p>
            <p className={s.say}>“{m.say}”</p>
          </div>
          <div className={s.side}>
            <div className={s.pick} role="group" aria-label="Pick your buddy">
              {buddies.map((x) => (
                <button key={x.id} type="button" aria-pressed={x.id === who} onClick={() => setWho(x.id)}>
                  <b>{x.name}</b>
                  <span>{x.line}</span>
                </button>
              ))}
            </div>
            <div className={s.moods} role="group" aria-label="Pick a mood">
              {moods.map((x, n) => (
                <button key={x.id} type="button" aria-pressed={n === i} onClick={() => setI(n)}>
                  <i style={{ background: x.color }} />
                  {x.name}
                </button>
              ))}
            </div>
            <ul>
              <li>Speaks in short, plain sentences. One idea per bubble.</li>
              <li>Never nags. &ldquo;Quiet for 1 hour&rdquo; is always one click away.</li>
              <li>Mood is always written in words too, never shape or colour alone.</li>
              <li>Lives in the tray, the timer pop-up and every empty state. Gentle motion, switched off with &ldquo;reduce motion&rdquo;.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
