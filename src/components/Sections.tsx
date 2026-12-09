import Image from "next/image";
import Link from "next/link";
import { compare } from "@/content/app";
import s from "./Sections.module.scss";

const ticker = "FPS and 1% low · GPU heat · CPU heat · Memory · Session timer · Heat alerts that wait · Slowdown detection · Before and after · Play-day heatmap · Global shortcuts · Light and dark · Steam import · Water reminders · ";

export function Marquee() {
  return (
    <div className={s.marquee} aria-hidden="true">
      <div className={s.track}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="eyebrow">
            {ticker}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Problem() {
  return (
    <section className="section section-dark" aria-labelledby="problem-title">
      <div className={`container ${s.stack}`}>
        <div className={s.head} data-reveal>
          <span className="eyebrow" style={{ color: "var(--warm)" }}>
            The problem
          </span>
          <h2 id="problem-title" className="h2">
            Most tools show a number. <span className="it" style={{ color: "var(--pink)" }}>None of them remember it.</span>
          </h2>
          <p className="lead" style={{ color: "var(--muted)", maxWidth: 640 }}>
            Your PC doesn&apos;t complain. It just gets hotter, throttles, and quietly makes your game feel worse. Here is one ordinary evening.
          </p>
        </div>
        <ol className={s.steps}>
          <li className="card-dark" data-reveal style={{ ["--d" as string]: "0ms" }}>
            <span className="eyebrow" style={{ color: "var(--cyan)" }}>19:22</span>
            <b>You start Neon Drift.</b>
            <span>Everything looks fine. 62 °C. 141 FPS.</span>
          </li>
          <li className={`card-dark ${s.hot}`} data-reveal style={{ ["--d" as string]: "120ms" }}>
            <span className="eyebrow" style={{ color: "var(--warm)" }}>20:05</span>
            <b>The card hits 86 °C for two minutes.</b>
            <span>Frames dip. You blame the game.</span>
          </li>
          <li className="card-dark" data-reveal style={{ ["--d" as string]: "240ms" }}>
            <span className="eyebrow" style={{ color: "var(--violet)" }}>21:14</span>
            <b>The session ends. The number is gone.</b>
            <span>Nothing was saved. Nobody noticed.</span>
          </li>
          <li className={s.finale} data-reveal style={{ ["--d" as string]: "360ms" }}>
            <span className="eyebrow">Next evening</span>
            <b>Gamer Buddy tells you first.</b>
            <span>“Your graphics card ran hot yesterday. Want to look at it together?”</span>
          </li>
        </ol>
        <p className={s.note}>Example uses the sample data shown in the app design.</p>
      </div>
    </section>
  );
}

export function Different() {
  return (
    <section id="different" className="section section-dark" aria-labelledby="diff-title" style={{ paddingTop: 0 }}>
      <div className={`container ${s.stack}`}>
        <div className={s.head} data-reveal>
          <span className="eyebrow" style={{ color: "var(--good)" }}>
            What makes it different
          </span>
          <h2 id="diff-title" className="h2">
            Not another monitor. <span className="it" style={{ color: "var(--cyan)" }}>A diary that talks back.</span>
          </h2>
        </div>
        <div className={s.table} data-reveal role="table" aria-label="A number monitor compared with Gamer Buddy">
          <div className={s.tr} role="row">
            <div className={`eyebrow ${s.thA}`} role="columnheader">A number monitor</div>
            <div className={`eyebrow ${s.thB}`} role="columnheader">Gamer Buddy</div>
          </div>
          {compare.map((r) => (
            <div className={s.tr} role="row" key={r.a}>
              <div className={s.tdA} role="cell">{r.a}</div>
              <div className={s.tdB} role="cell">{r.b}</div>
            </div>
          ))}
        </div>
        <div className={`card-dark ${s.honest}`} data-reveal>
          <Image src="/images/buddy-volt-cheering.webp" alt="" width={90} height={90} />
          <div>
            <b>It says “not enough data” instead of guessing.</b>
            <p>
              A trend is only called cooler or hotter after a change of 3 °C or more, across at least 5 sessions on each side. Every verdict ends with the reminder that room temperature and game updates also change results.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const heat = ["#1A2236", "#2b5878", "#3b8fb8", "#4CC9FF"];

export function Features() {
  const cells = Array.from({ length: 26 * 5 }, (_, i) => heat[((i * 5 + Math.floor(i / 6) + (i % 7)) % 9) % 4 === 0 && i % 3 ? 0 : ((i * 5 + Math.floor(i / 6)) % 7) % 4]);
  const kbd = ["Ctrl", "Shift", "H"];
  return (
    <section id="features" className="section section-light" aria-labelledby="feat-title">
      <div className={`container ${s.stack}`}>
        <div className={s.head} data-reveal>
          <span className="eyebrow" style={{ color: "var(--blue)" }}>
            Everything it does
          </span>
          <h2 id="feat-title" className="h2">
            Nine small rooms, <span className="it" style={{ color: "var(--blue)" }}>one tidy house.</span>
          </h2>
        </div>
        <div className={s.bento}>
          <article data-glow data-reveal className={`${s.tile} ${s.w2} ${s.warm}`}>
            <span className="eyebrow" style={{ color: "var(--warm-d)" }}>Heat alerts that wait</span>
            <h3>&ldquo;Graphics card at 86 °C.&rdquo; It stays until you answer.</h3>
            <div className={s.meter} aria-hidden="true">
              <div />
              <i />
            </div>
            <div className={s.scale} aria-hidden="true"><span>0 °C</span><span>limit 83 °C</span></div>
            <p>You get Solved, Ignore and See graph. Pop-ups never take focus from the game, and two is the most you ever see.</p>
          </article>
          <article data-glow data-reveal className={s.tile} style={{ ["--d" as string]: "80ms" }}>
            <span className="eyebrow" style={{ color: "var(--violet-d)" }}>Slowdown detection</span>
            <h3>Catches the heat that slows your PC down.</h3>
            <p>Near the limit, high load and a dropping clock for 30 seconds: that counts. Slowdowns are counted for each game.</p>
          </article>
          <article data-glow data-reveal className={s.tile}>
            <span className="eyebrow" style={{ color: "var(--blue)" }}>Session timer</span>
            <div className={s.ring} aria-hidden="true"><div>1:00:00</div></div>
            <p>30 min, 1 h, 2 h, 3 h or custom. It counts only while the game runs. Your buddy cheers when it ends, with + 10 min one click away.</p>
          </article>
          <article data-glow data-reveal className={s.tile} style={{ ["--d" as string]: "80ms" }}>
            <span className="eyebrow" style={{ color: "var(--good-d)" }}>Gentle reminders</span>
            <h3>&ldquo;Water time. You have been playing for 30 minutes.&rdquo;</h3>
            <p>Fades after 60 seconds. Pause all reminders with one shortcut.</p>
          </article>
          <article data-glow data-reveal className={s.tile}>
            <span className="eyebrow" style={{ color: "var(--blue)" }}>Steam import</span>
            <h3>Your library in one click.</h3>
            <p>It looks through Steam, Epic, GOG, Ubisoft and the EA app on your PC, with no login. Or pick a game's file or folder yourself.</p>
          </article>
          <article data-glow data-reveal className={`${s.tile} ${s.w2}`}>
            <span className="eyebrow" style={{ color: "var(--blue)" }}>Your play days</span>
            <div className={s.heat} aria-hidden="true">
              {cells.map((c, i) => (
                <i key={i} style={{ background: c }} />
              ))}
            </div>
            <p>Twenty-six weeks of play, one square a day. See the weeks you binged and the weeks the PC rested.</p>
          </article>
          <article data-glow data-reveal className={s.tile}>
            <span className="eyebrow" style={{ color: "var(--violet-d)" }}>Global shortcuts</span>
            <div className={s.keys} aria-hidden="true">
              {kbd.map((k) => (
                <kbd key={k}>{k}</kbd>
              ))}
            </div>
            <p>Hide the stats, mute alerts, mark a moment on the graph. Every key can be changed.</p>
          </article>
          <article data-glow data-reveal className={s.tile} style={{ ["--d" as string]: "80ms" }}>
            <span className="eyebrow" style={{ color: "var(--blue)" }}>Light and dark</span>
            <div className={s.themes} aria-hidden="true"><i /><i /></div>
            <p>Follows Windows by default. Switch by hand any time.</p>
          </article>
          <article data-glow data-reveal className={`${s.tile} ${s.w2} ${s.dark}`}>
            <span className="eyebrow" style={{ color: "var(--good)" }}>Yours, on your PC</span>
            <h3>History stays on your machine. Back it up in one zip.</h3>
            <p>It also notices when you walk away: no keyboard or mouse for 10 minutes pauses the session clock.</p>
          </article>
        </div>
        <div className={s.more} data-reveal>
          <Link href="/case-study" className="btn btn-ghost">How we designed it</Link>
          <Link href="/faq" className="btn btn-ghost">Read the FAQ</Link>
        </div>
      </div>
    </section>
  );
}
