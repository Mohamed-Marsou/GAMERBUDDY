export type Faq = { group: string; q: string; a: string };

export const faqs: Faq[] = [
  { group: "Getting it", q: "Is it free?", a: "The demo is free by request. The price of the full version has not been decided yet, so we will not promise one here." },
  { group: "Getting it", q: "How do I get the demo?", a: "Fill in the request form on the home page. A person reads it and emails you the Windows installer, usually within 24 hours, together with a short install guide." },
  { group: "Getting it", q: "Which systems does it run on?", a: "Gamer Buddy is a Windows desktop app built for 64-bit Windows. There is no Mac or Linux version." },
  { group: "Getting it", q: "Do I need to install anything else?", a: "No. The installer is self-contained, around 60 MB, so you do not need to install .NET. Showing CPU temperature needs a small extra driver, and the installer links to it." },
  { group: "Getting it", q: "Why does Windows show a warning when I install?", a: "The installer is not code-signed yet, so Windows SmartScreen warns about unknown publishers. Click More info, then Run anyway. Code signing is planned." },
  { group: "Using it", q: "Will FPS show in my game?", a: "Gamer Buddy reads DirectX frame events from Windows. Games that use kernel-level anti-cheat, or exclusive full screen, can block those events. Borderless windowed mode usually works, and the app tells you why FPS is missing instead of showing a silent dash." },
  { group: "Using it", q: "Will it slow my games down?", a: "It is built to stay quiet: a small overlay and pop-ups that never take focus from the game. Because every PC is different, we ask demo users to tell us if they notice any change." },
  { group: "Using it", q: "What does Axo do?", a: "Axo is the mascot. It shows how your PC is doing through four moods (watching, cheering, worried and sleeping) and always says the same thing in words, so you never depend on a face or a colour." },
  { group: "Using it", q: "Can I turn the stats and pop-ups off?", a: "Yes. Ctrl Shift H hides the stats overlay, Ctrl Shift M mutes alerts for the session, and Ctrl Shift R pauses reminders. All shortcuts can be changed or switched off." },
  { group: "Your data", q: "Where does my data go?", a: "Your play history, sessions and settings stay on your PC. The website only receives what you type into the demo request form." },
  { group: "Your data", q: "What does the Send feedback button send?", a: "Nothing, until you choose to. It creates a zip with the error log, the app and Windows versions, your CPU and GPU names and the FPS status. It contains no game history, and you decide whether to email it." },
  { group: "Your data", q: "How do I uninstall it?", a: "Use Windows Settings, Apps, Installed apps. The uninstaller removes the start-up task and asks whether to keep or delete your history folder." },
];
