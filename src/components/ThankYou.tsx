"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import s from "./ThankYou.module.scss";

const dots = [
  ["var(--cyan)", "-150px", "-120px"],
  ["var(--pink)", "140px", "-150px"],
  ["var(--warm)", "-110px", "-40px"],
  ["var(--violet)", "170px", "-60px"],
  ["var(--good)", "-40px", "-190px"],
  ["var(--danger)", "60px", "-180px"],
];

export default function ThankYou() {
  const [who, setWho] = useState({ name: "friend", email: "your inbox" });

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("gb-demo");
      if (raw) {
        const d = JSON.parse(raw) as { name?: string; email?: string };
        setWho({ name: d.name?.split(" ")[0] || "friend", email: d.email || "your inbox" });
      }
    } catch {}
  }, []);

  return (
    <div className={s.page}>
      <p className={`eyebrow ${s.a1}`}>
        <i aria-hidden="true" /> Request received
      </p>

      <div className={s.scene} aria-hidden="true">
        {dots.map(([c, x, y], i) => (
          <span key={i} className={s.dot} style={{ background: c, ["--x" as string]: x, ["--y" as string]: y }} />
        ))}
        <div className={s.buddy}>
          <Image src="/images/buddy-volt-cheering.webp" alt="" width={124} height={124} className={s.buddyImg} />
        </div>
        <div className={s.env}>
          <div className={s.back} />
          <div className={s.letter}>
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className={s.front} />
          <div className={s.flap} />
        </div>
      </div>

      <div className={s.text}>
        <h1 className={s.a2}>
          Sent, {who.name}. <span className="it">Your buddy&apos;s on it.</span>
        </h1>
        <p className={s.a3}>
          We will email your demo and install notes to <strong>{who.email}</strong>. Replies usually land within 24 hours.
        </p>
      </div>

      <div className={`card-dark ${s.next} ${s.a4}`}>
        <div className={s.nextHead}>
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <circle cx="14" cy="14" r="13" fill="#3DDC97" />
            <path className={s.tick} d="M8 14.5l4 4 8-9" fill="none" stroke="#031422" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <b>What happens next</b>
        </div>
        <ol>
          <li><span style={{ color: "var(--cyan)" }}>01 · Now</span><b>Request saved</b>Your PC details reached the team.</li>
          <li><span style={{ color: "var(--warm)" }}>02 · Within 24 h</span><b>A person reads it</b>We check your graphics card and games.</li>
          <li><span style={{ color: "var(--good)" }}>03 · Then</span><b>Installer in your inbox</b>Plus a 5-line guide for the Windows warning.</li>
        </ol>
        <div className={s.bar}><div /></div>
      </div>

      <div className={`${s.actions} ${s.a4}`}>
        <Link href="/" className="btn btn-dark">Back to the page</Link>
        <Link href="/support#windows-warning" className="btn btn-dark">Prepare for the Windows warning</Link>
      </div>
    </div>
  );
}
