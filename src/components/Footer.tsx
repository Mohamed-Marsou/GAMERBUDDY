import Image from "next/image";
import Link from "next/link";
import { footerColumns, site } from "@/config/site";
import s from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`container ${s.band}`} data-reveal>
        <div className={s.bandText}>
          <span className="eyebrow">Ready when you are</span>
          <p className={s.bandTitle}>
            Meet your buddy on <span className="it">your own PC.</span>
          </p>
        </div>
        <Link href="/#demo" className="btn btn-cyan">
          Request the demo
        </Link>
      </div>

      <div className={`container ${s.grid}`}>
        <div className={s.brand}>
          <Link href="/" className={s.logo}>
            <Image src="/images/buddy-volt-watching.webp" alt="" width={56} height={56} />
            <span>{site.name}</span>
          </Link>
          <p>{site.tagline}</p>
          <p className={s.status}>
            <i aria-hidden="true" /> Demo open by request
          </p>
          <a className={s.mail} href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title} className={s.col}>
            <h2>{col.title}</h2>
            <ul>
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className={`container ${s.bottom}`}>
        <span>
          © {site.year} {site.name}. Designed and built by{" "}
          <a href={site.makerUrl} target="_blank" rel="noopener noreferrer">
            {site.maker}
          </a>
          , {site.makerPlace}.
        </span>
        <span>Screenshots show sample data.</span>
        <a href="#top" className={s.top}>
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
