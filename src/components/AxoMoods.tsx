"use client";

import Image from "next/image";
import { useState } from "react";
import { moods } from "@/content/app";
import s from "./AxoMoods.module.scss";

export default function AxoMoods() {
  const [i, setI] = useState(0);
  const m = moods[i];

  return (
    <section id="axo" className="section section-dark" aria-labelledby="axo-title">
      <div className={`container ${s.wrap}`}>
        <div className={s.head} data-reveal>
          <span className="eyebrow" style={{ color: "var(--pink)" }}>
            The mascot
          </span>
          <h2 id="axo-title" className="h2">
            Meet Axo. <span className="it" style={{ color: "var(--pink)" }}>It wears the headset so you don&apos;t have to read charts.</span>
          </h2>
        </div>
        <div className={s.grid} data-reveal>
          <div className={`card-dark ${s.stage}`} style={{ borderColor: m.color }} aria-live="polite">
            <div key={m.id} className={s.pop}>
              <Image src={m.img} alt={`Axo, ${m.name.toLowerCase()}`} width={270} height={244} className={s.axo} />
            </div>
            <b>{m.name}</b>
            <p className={s.when}>{m.when}</p>
            <p className={s.say}>“{m.say}”</p>
          </div>
          <div className={s.side}>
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
              <li>Mood is always written in words too, never face or colour alone.</li>
              <li>Lives in the tray, the timer pop-up and every empty state. Gentle motion, switched off with &ldquo;reduce motion&rdquo;.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
