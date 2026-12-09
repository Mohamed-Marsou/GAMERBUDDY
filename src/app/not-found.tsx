import Link from "next/link";
import PageShell from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell eyebrow="Error 404" title={<>Your buddy can&apos;t find <span className="it" style={{ color: "var(--blue)" }}>that page.</span></>} lead="It may have moved, or the link has a typo." mood="worry">
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <Link href="/" className="btn btn-blue">Back home</Link>
        <Link href="/faq" className="btn btn-ghost">Read the FAQ</Link>
        <Link href="/support" className="btn btn-ghost">Contact support</Link>
      </div>
    </PageShell>
  );
}
