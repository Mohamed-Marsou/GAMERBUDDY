import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { changelog } from "@/content/app";

export const metadata: Metadata = {
  title: "Changelog",
  description: "What is in each Gamer Buddy build.",
  alternates: { canonical: "/changelog" },
};

export default function ChangelogPage() {
  return (
    <PageShell eyebrow="Changelog" title={<>What&apos;s <span className="it" style={{ color: "var(--blue)" }}>inside.</span></>} lead="Every build, newest first." prose mood="sleep">
      {changelog.map((c) => (
        <section key={c.version}>
          <h2>
            {c.version} <small style={{ fontWeight: 400, fontSize: 15, color: "var(--ink-muted)" }}>· {c.date}</small>
          </h2>
          <ul>
            {c.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </section>
      ))}
    </PageShell>
  );
}
