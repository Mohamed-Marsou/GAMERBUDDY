import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with the Gamer Buddy demo: install steps, the Windows SmartScreen warning, missing FPS and how to send feedback.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return (
    <PageShell eyebrow="Support" title={<>We&apos;re here <span className="it" style={{ color: "var(--blue)" }}>to help.</span></>} lead="Most problems are one of the three below. If yours is not, write to us." prose>
      <h2 id="windows-warning">Windows shows a warning when I install</h2>
      <p>The installer is not code-signed yet, so Windows SmartScreen says it is from an unknown publisher. That is expected for the demo.</p>
      <ul>
        <li>Click <strong>More info</strong> in the blue window.</li>
        <li>Click <strong>Run anyway</strong>.</li>
        <li>Accept the administrator prompt. It lets Gamer Buddy read frame rate and start with Windows.</li>
      </ul>

      <h2 id="no-fps">FPS shows a dash</h2>
      <ul>
        <li>Run the game in <strong>borderless windowed</strong> mode instead of exclusive full screen.</li>
        <li>Games with kernel-level anti-cheat can block frame events. In that case Gamer Buddy still records heat and load.</li>
        <li>Restart Gamer Buddy, then start the game again.</li>
      </ul>

      <h2 id="no-cpu-temp">CPU temperature is missing</h2>
      <p>Reading CPU temperature needs a small extra driver. The last page of the installer links to it. Install it, then restart Gamer Buddy.</p>

      <h2 id="feedback">Send feedback</h2>
      <p>In the app, open Settings, then Send feedback. It creates a zip with the error log, app and Windows versions, your CPU and GPU names and the FPS status. It contains no game history. Email the zip to us.</p>

      <h2 id="contact">Contact</h2>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a>. We reply within 24 hours. Please include your Windows version and graphics card.
      </p>
      <p>
        Looking for the demo? <Link href="/#demo">Request it here</Link>. More answers are on the <Link href="/faq">FAQ</Link>.
      </p>
    </PageShell>
  );
}
