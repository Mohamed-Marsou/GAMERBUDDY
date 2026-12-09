export type Faq = { group: string; q: string; a: string };

export const faqs: Faq[] = [
  { group: "Getting it", q: "Is it free?", a: "The demo is free by request. The price of the full version has not been decided yet, so we will not promise one here." },
  { group: "Getting it", q: "How do I get the demo?", a: "Fill in the request form on the home page. A person reads it and emails you the Windows setup file, usually within 24 hours, together with a short install guide." },
  { group: "Getting it", q: "Which systems does it run on?", a: "Gamer Buddy is a Windows desktop app for 64-bit Windows 10 and 11. There is no Mac or Linux version." },
  { group: "Getting it", q: "Do I need to install anything else?", a: "No. The setup file is self-contained, around 56 MB, so you do not need to install .NET. It adds Microsoft's WebView2 if your PC lacks it, and offers a small free driver (PawnIO) for processor temperature." },
  { group: "Getting it", q: "Why does Windows show a warning when I install?", a: "The setup file is not code-signed yet, so Windows SmartScreen warns about unknown publishers. Click More info, then Run anyway. Code signing is planned." },
  { group: "Using it", q: "Will FPS show in my game?", a: "Gamer Buddy reads frame events from Windows, which needs administrator rights, and the setup takes care of that. Games with kernel-level anti-cheat, exclusive full screen, or some security programs can still block those events. When that happens the app says why instead of showing a silent dash." },
  { group: "Using it", q: "Will it slow my games down?", a: "It is built to stay quiet: see-through numbers and pop-ups that never take focus from the game. Because every PC is different, we ask demo users to tell us if they notice any change." },
  { group: "Using it", q: "Who are Volt and Nova?", a: "They are the two buddies. You pick one when you start, and it shows how your PC is doing through four moods (watching, cheering, worried and sleeping). It always says the same thing in words, so you never depend on a shape or a colour." },
  { group: "Using it", q: "Can I turn the stats and pop-ups off?", a: "Yes. Ctrl Shift H hides the stats over the game, Ctrl Shift M mutes alerts for the session, and Ctrl Shift R pauses reminders. All shortcuts can be changed or switched off." },
  { group: "Your data", q: "Where does my data go?", a: "Your play history, sessions and settings stay on your PC. The website only receives what you type into the demo request form. The app goes online to fetch game pictures from Steam's public store and to ask whether a newer version exists." },
  { group: "Your data", q: "Why does it need administrator rights?", a: "Windows only lets administrators count frames and read processor temperature. The setup asks you once, and the app then starts with those rights. It starts your games normally, without them." },
  { group: "Your data", q: "How do I uninstall it?", a: "Use Windows Settings, Apps, Installed apps. The uninstaller removes the start-up task and leaves your history folder, so a reinstall picks up where you stopped." },
  { group: "Using it", q: "What do I send you when something goes wrong?", a: "In the app, open Settings, then Open folder, and email us the file errors.log. It lists errors only, with no game history." },
];
