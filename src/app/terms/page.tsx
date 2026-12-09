import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms for using this website and the Gamer Buddy demo.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PageShell eyebrow="Legal" title="Terms of use" lead={`Last updated ${site.updated}.`} prose>
      <p>
        By using this website or installing the {site.name} demo you agree to these terms. {site.name} is made by {site.maker}, {site.makerPlace}.
      </p>

      <h2>The demo</h2>
      <ul>
        <li>The demo is a pre-release build provided free for evaluation. It may contain errors and may change or stop working.</li>
        <li>You may install it on PCs you own or manage, and use it for personal, non-commercial purposes.</li>
        <li>You may not copy, resell, reverse-engineer or redistribute the installer or app, except where the law allows it.</li>
      </ul>

      <h2>How it works on your PC</h2>
      <p>
        The app reads hardware sensors and graphics frame events, and may ask for administrator rights to do so. It also starts with Windows if you choose that during install. You can uninstall it at any time from Windows Settings.
      </p>

      <h2>No guarantee about your hardware</h2>
      <p>
        Gamer Buddy gives estimates and plain-language suggestions based on sensor readings. They are not a diagnosis. Room temperature, game updates and sensor accuracy also affect results. You remain responsible for your hardware and for any changes you make because of what the app shows.
      </p>

      <h2>Warranty and liability</h2>
      <p>
        The demo and this website are provided &ldquo;as is&rdquo;, without warranties of any kind. To the extent the law allows, {site.maker} is not liable for indirect or consequential loss, or for loss of data, arising from your use of the demo.
      </p>

      <h2>Feedback</h2>
      <p>If you send us feedback or reports, you allow us to use them to improve the product, without obligation to you.</p>

      <h2>Third-party software</h2>
      <p>The app uses open-source components such as LibreHardwareMonitor, SQLite and the .NET runtime under their own licences. This website uses Space Grotesk and Inter under the SIL Open Font License; the app uses the fonts that come with Windows.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of Morocco, and the courts of Tangier have jurisdiction, unless the law of your country gives you stronger rights.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </PageShell>
  );
}
