import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { site } from "@/config/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/RevealObserver";
import "@/styles/globals.scss";

const body = Inter({ subsets: ["latin"], variable: "--f-body", display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--f-display", display: "swap", weight: ["500", "700"] });
const serif = Instrument_Serif({ subsets: ["latin"], variable: "--f-serif", display: "swap", weight: "400", style: "italic" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap", weight: "500" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.maker, url: site.makerUrl }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, title: `${site.name}: ${site.tagline}`, description: site.description, url: "/", locale: "en_US" },
  twitter: { card: "summary_large_image", title: `${site.name}: ${site.tagline}`, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [{ color: "#F3F5FA" }],
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  description: site.description,
  operatingSystem: "Windows",
  applicationCategory: "GameApplication",
  url: site.url,
  author: { "@type": "Organization", name: site.maker, url: site.makerUrl },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${body.variable} ${display.variable} ${serif.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
