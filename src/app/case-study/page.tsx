import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";

export const metadata: Metadata = {
  title: "Case study",
  description: "How Gamer Buddy was designed and built: the brief, the personas, six design rules, the palette and the path to v1.",
  alternates: { canonical: "/case-study" },
};

export default function CaseStudyPage() {
  return (
    <div className="section section-light" style={{ paddingTop: "clamp(48px,7vw,88px)" }}>
      <div className="container">
        <CaseStudy />
      </div>
    </div>
  );
}
