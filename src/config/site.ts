export const site = {
  name: "Gamer Buddy",
  tagline: "Your PC's health diary for gaming.",
  description:
    "Gamer Buddy is a Windows app that watches heat, speed and memory while you play, remembers every session, and tells you in plain words what changed and what to do next.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@example.com",
  maker: "Altio Agency",
  makerUrl: "https://altioagency.com",
  makerPlace: "Tangier, Morocco",
  updated: "9 December 2026",
  year: 2026,
} as const;

export const nav = [
  { href: "/#tour", label: "The app" },
  { href: "/#different", label: "Why it's different" },
  { href: "/#features", label: "Features" },
  { href: "/#buddy", label: "Your buddy" },
  { href: "/case-study", label: "Case study" },
  { href: "/faq", label: "FAQ" },
] as const;

export const footerColumns = [
  {
    title: "Product",
    links: [
      { href: "/#tour", label: "App tour" },
      { href: "/#features", label: "Features" },
      { href: "/#buddy", label: "Meet your buddy" },
      { href: "/changelog", label: "Changelog" },
      { href: "/#demo", label: "Request the demo" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/case-study", label: "Case study" },
      { href: "/faq", label: "FAQ" },
      { href: "/support", label: "Support" },
      { href: "/support#windows-warning", label: "Windows warning" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/privacy#data-we-collect", label: "Your data" },
    ],
  },
] as const;
