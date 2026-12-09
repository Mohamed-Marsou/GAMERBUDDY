import Link from "next/link";
import { path, personas, rules, stack, swatchesDark, swatchesLight } from "@/content/app";
import s from "./CaseStudy.module.scss";

const meta = [
  ["Product", "Gamer Buddy"],
  ["Type", "Windows desktop app"],
  ["Scope", "Product, design, build, installer, brand"],
  ["Status", "Demo by request, testing with friends"],
];

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div className={s.block} data-reveal>
      <div className={s.blockHead}>
        <span className="eyebrow">{n}</span>
        <h3>{title}</h3>
      </div>
      {children}
    </div>
  );
}

export default function CaseStudy({ teaser = false }: { teaser?: boolean }) {
  return (
    <div className={s.wrap}>
      <div className={s.intro} data-reveal>
        <span className="eyebrow" style={{ color: "var(--blue)" }}>
          Case study · Altio Agency
        </span>
        <h2 className="h2">
          Players don&apos;t know their PC is unhealthy <span className="it" style={{ color: "var(--blue)" }}>until it breaks.</span>
        </h2>
        <dl className={s.meta}>
          {meta.map(([k, val]) => (
            <div key={k}>
              <dt className="eyebrow">{k}</dt>
              <dd>{val}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Block n="01 · The brief" title="A friendly guardian, not a dashboard.">
        <p className={s.big}>
          Hardware tools are built for people who already know what 86 °C means. Most players just want to know: is my PC okay, and did my last change help? The brief was a quiet companion that records every session, speaks plain language, and never gets in the way of the game.
        </p>
      </Block>

      <Block n="02 · Who it's for" title="Three design personas.">
        <div className={s.cards}>
          {personas.map((p) => (
            <article key={p.name} className="card-light">
              <b>{p.name}</b>
              <p>{p.need}</p>
              <p>
                <strong>We built:</strong> {p.built}
              </p>
            </article>
          ))}
        </div>
      </Block>

      {teaser ? (
        <div data-reveal>
          <Link href="/case-study" className="btn btn-blue">
            Read the full case study
          </Link>
        </div>
      ) : (
        <>
          <Block n="03 · Design decisions" title="Six rules that shaped every screen.">
            <ol className={s.rules}>
              {rules.map((r, i) => (
                <li key={r.t}>
                  <span className="eyebrow">0{i + 1}</span>
                  <div>
                    <b>{r.t}</b>
                    <p>{r.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Block>

          <div className={s.palettes} data-reveal>
            <div className={s.pDark}>
              <span className="eyebrow">Dark palette</span>
              <div>
                {swatchesDark.map((c) => (
                  <figure key={c}>
                    <i style={{ background: c }} />
                    <figcaption>{c}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <div className={`card-light ${s.pLight}`}>
              <span className="eyebrow">Light palette</span>
              <div>
                {swatchesLight.map((c) => (
                  <figure key={c}>
                    <i style={{ background: c }} />
                    <figcaption>{c}</figcaption>
                  </figure>
                ))}
              </div>
              <p className={s.type}>
                <span>Aa 62 °C</span> Bahnschrift for headings, Segoe UI for text
              </p>
            </div>
          </div>

          <Block n="04 · Under the hood" title="Built for Windows, kept local.">
            <ul className={s.tags}>
              {stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className={s.mut}>
              Frame rate comes from Windows graphics events, temperatures from hardware sensors, and everything lands in a local database with rollups so charts stay fast. The screens are drawn from the design files by Microsoft's WebView2, and the app ships as one self-contained setup file, so nothing else needs installing.
            </p>
          </Block>

          <Block n="05 · Path to v1" title="Eight steps, shipped to friends first.">
            <ol className={s.path}>
              {path.map((p, i) => (
                <li key={p} data-last={i === path.length - 1}>
                  <span className="eyebrow">Step 0{i + 1}</span>
                  <b>{p}</b>
                </li>
              ))}
            </ol>
            <p className={s.mut}>
              Next: real reports from friends decide what gets fixed first. Crashes, then wrong numbers, then FPS gaps, then polish.
            </p>
          </Block>

          <div className={s.cta} data-reveal>
            <b>Want to try it on your own PC?</b>
            <Link href="/#demo" className="btn btn-cyan">
              Request the demo
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
