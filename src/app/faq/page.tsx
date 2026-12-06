import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import FaqList from "@/components/FaqList";
import { faqs } from "@/content/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about getting the Gamer Buddy demo, the Windows warning, FPS in games, and where your data goes.",
  alternates: { canonical: "/faq" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqPage() {
  return (
    <PageShell eyebrow="FAQ" title={<>Good <span className="it" style={{ color: "var(--blue)" }}>questions.</span></>} lead="Straight answers about the demo, the app and your data." mood="cheer">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FaqList items={faqs} grouped />
      <p style={{ marginTop: 40, color: "var(--ink-muted)" }}>
        Still stuck? <Link href="/support" style={{ color: "var(--blue)" }}>Contact support</Link>.
      </p>
    </PageShell>
  );
}
