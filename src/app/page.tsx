import Link from "next/link";
import Hero from "@/components/Hero";
import { Marquee, Problem, Different, Features } from "@/components/Sections";
import Tour from "@/components/Tour";
import BuddyMoods from "@/components/BuddyMoods";
import CaseStudy from "@/components/CaseStudy";
import DemoSection from "@/components/DemoSection";
import FaqList from "@/components/FaqList";
import { faqs } from "@/content/faq";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Problem />
      <Different />
      <Tour />
      <Features />
      <BuddyMoods />
      <section id="case" className="section section-light">
        <div className="container">
          <CaseStudy teaser />
        </div>
      </section>
      <DemoSection />
      <section className="section section-light" aria-labelledby="faq-title">
        <div className="container" style={{ display: "grid", gap: 40, gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", alignItems: "start" }}>
          <div data-reveal style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <span className="eyebrow" style={{ color: "var(--blue)" }}>Honest answers</span>
            <h2 id="faq-title" className="h2">
              Good <span className="it" style={{ color: "var(--blue)" }}>questions.</span>
            </h2>
            <Link href="/faq" className="btn btn-ghost" style={{ width: "fit-content" }}>
              All questions
            </Link>
          </div>
          <FaqList items={[faqs[0], faqs[4], faqs[5], faqs[9], faqs[3]]} />
        </div>
      </section>
    </>
  );
}
