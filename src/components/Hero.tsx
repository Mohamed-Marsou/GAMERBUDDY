import Image from "next/image";
import Link from "next/link";
import LiveChips from "./LiveChips";
import s from "./Hero.module.scss";

const words = ["Your", "PC's", "health", "diary"];

export default function Hero() {
  return (
    <section id="top" className={s.hero}>
      <div className={`container ${s.wrap}`}>
        <div className={s.copy}>
          <p className={`eyebrow ${s.kicker}`}>
            <i aria-hidden="true" /> Windows desktop app · Demo by request
          </p>
          <h1 className={s.title}>
            {words.map((w, i) => (
              <span key={w} className={s.word} style={{ animationDelay: `${0.1 + i * 0.09}s` }}>
                {w}{" "}
              </span>
            ))}
            <span className={`it ${s.word} ${s.accent}`} style={{ animationDelay: "0.55s" }}>
              for gaming.
            </span>
          </h1>
          <p className={`lead ${s.sub}`}>
            Gamer Buddy sits quietly while you play. It watches heat, speed and memory, remembers every session, and tells you in plain words what changed and what to do next.
          </p>
          <div className={s.actions}>
            <Link href="/#demo" className="btn btn-blue">
              Request the demo
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link href="/#tour" className="btn btn-ghost">
              See it in action
            </Link>
          </div>
          <ul className={s.proof}>
            <li>FPS in the game</li>
            <li>Every session remembered</li>
            <li>Plain-words verdicts</li>
          </ul>
        </div>

        <div className={s.stage}>
          <div className={s.window}>
            <div className={s.titlebar}>
              <span>
                <Image src="/images/buddy-volt-watching.webp" alt="" width={20} height={20} />
                Gamer Buddy
              </span>
              <span aria-hidden="true" className={s.ctl}>
                <i />
                <i />
                <i />
              </span>
            </div>
            <Image
              src="/images/app-home-dark.webp"
              alt="The Gamer Buddy home screen: continue playing Neon Drift, live graphics card, processor and memory readings, and a health score"
              width={1440}
              height={1000}
              priority
              sizes="(min-width: 1200px) 640px, 92vw"
            />
          </div>
          <LiveChips />
          <div className={s.buddy}>
            <Image src="/images/buddy-volt-cheering.webp" alt="Volt, the Gamer Buddy mascot, cheering" width={248} height={248} />
            <p>“Good session. Your PC stayed cool.”</p>
          </div>
        </div>
      </div>
    </section>
  );
}
