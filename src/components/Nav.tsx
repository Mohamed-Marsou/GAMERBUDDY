"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/config/site";
import s from "./Nav.module.scss";

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={s.header}>
      <div className={`container ${s.bar}`}>
        <Link href="/" className={s.logo} onClick={() => setOpen(false)}>
          <Image src="/images/buddy-volt-watching.webp" alt="" width={36} height={36} priority />
          <span>{site.name}</span>
        </Link>
        <nav className={s.links} aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className={s.right}>
          <Link href="/#demo" className={`btn btn-blue ${s.cta}`}>
            Request the demo
          </Link>
          <button
            type="button"
            className={s.burger}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span data-open={open} />
          </button>
        </div>
      </div>
      <div id="mobile-menu" className={s.sheet} data-open={open} hidden={!open}>
        <nav aria-label="Mobile" className="container">
          {nav.map((n, i) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} style={{ transitionDelay: `${i * 40}ms` }}>
              {n.label}
            </Link>
          ))}
          <Link href="/#demo" className="btn btn-blue" onClick={() => setOpen(false)}>
            Request the demo
          </Link>
        </nav>
      </div>
      <div aria-hidden="true" className={s.progress} />
    </header>
  );
}
