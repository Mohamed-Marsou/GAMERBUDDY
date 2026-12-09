import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What this website and the Gamer Buddy app do with your data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PageShell eyebrow="Legal" title="Privacy policy" lead={`Last updated ${site.updated}. Plain language, no tricks.`} prose>
      <p>
        This policy covers the {site.name} website and the demo request form. {site.name} is made by {site.maker}, {site.makerPlace} (&ldquo;we&rdquo;).
      </p>

      <h2 id="data-we-collect">Data we collect</h2>
      <h3>On this website</h3>
      <ul>
        <li><strong>Demo request form:</strong> your name, email address, Windows version, and optionally your graphics card and the games you play. We collect this only when you send the form.</li>
        <li><strong>Your device, briefly:</strong> your IP address is used in memory to limit abuse of the form and is not stored with your request.</li>
        <li>We do not use advertising or tracking cookies. The site sets no cookies. A small amount of session storage keeps your name for the thank-you page and is cleared when you close the tab.</li>
      </ul>
      <h3>In the app</h3>
      <ul>
        <li>Your play history, sessions, settings and covers stay on your PC.</li>
        <li>The app asks Steam&apos;s public store for game pictures, using the game&apos;s name, and asks GitHub once a day whether a newer version exists. Neither request carries your play history.</li>
        <li>If something goes wrong you can email us the errors.log file from the app&apos;s data folder. It lists errors only. Nothing is sent unless you send it.</li>
      </ul>

      <h2>Why we use it</h2>
      <ul>
        <li>To email you the demo and installation notes, and to send one follow-up email.</li>
        <li>To understand which hardware people play on, so we can fix problems on it.</li>
      </ul>
      <p>The legal basis is your consent, which you give by ticking the box on the form, and our legitimate interest in running the demo.</p>

      <h2>Who processes it</h2>
      <p>Email is sent through Resend, our email provider. Our host is Vercel, which serves the website. We do not sell your data and we do not share it for advertising.</p>

      <h2>How long we keep it</h2>
      <p>Demo requests are kept for up to 12 months after your request, then deleted. You can ask us to delete yours sooner.</p>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete your data, or withdraw your consent at any time, by writing to <a href={`mailto:${site.email}`}>{site.email}</a>. We answer within 30 days.
      </p>

      <h2>Children</h2>
      <p>The demo is not aimed at children under 13, and we do not knowingly collect their data.</p>

      <h2>Changes</h2>
      <p>If we change this policy we will update the date above.</p>
    </PageShell>
  );
}
