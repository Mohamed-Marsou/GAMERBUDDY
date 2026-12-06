export type TourTab = {
  id: string;
  label: string;
  dark: string;
  light: string;
  w: number;
  h: number;
  alt: string;
  title: string;
  body: string;
  points: string[];
};

export const tour: TourTab[] = [
  {
    id: "home",
    label: "Home",
    dark: "/images/home-dark.webp",
    light: "/images/home-light.webp",
    w: 1440,
    h: 1246,
    alt: "Gamer Buddy home screen with live graphics card, processor, memory and FPS tiles, a heat alert and this week's hours played",
    title: "Before you play",
    body: "Open it and know how your PC is, in one glance. Pick up where you left off and hear what Axo noticed.",
    points: [
      "Live graphics card, processor, memory and FPS tiles, each with a status word",
      "Axo tells you what happened last night, with Tell me more and Quiet for 1 hour",
      "Heat alerts stay until you solve them, ignore them, or a cooler session passes",
    ],
  },
  {
    id: "game",
    label: "Game page",
    dark: "/images/game-dark.webp",
    light: "/images/game-light.webp",
    w: 1440,
    h: 1907,
    alt: "A game page with a session chart, a one-hour timer ring, time by temperature, a smoothness score and the latest sessions",
    title: "Every game has a story",
    body: "See how each session went, set a timer, and open a report that ends with a plain verdict.",
    points: [
      "Switch the chart between FPS, GPU temp, CPU temp, GPU load and memory",
      "Time by temperature: cool, warm and hot, with the limits spelled out",
      "A smoothness score out of 100 and the number of stutters per hour",
    ],
  },
  {
    id: "health",
    label: "Health",
    dark: "/images/health-dark.webp",
    light: "/images/health-light.webp",
    w: 1440,
    h: 1714,
    alt: "The PC health page with a heat trend, Axo's verdict, a before and after comparison, logged events and a play-day heatmap",
    title: "The diary pays off here",
    body: "Weeks and months of sessions turn into trends. Log a clean-up or a new driver and see whether it helped.",
    points: [
      "Heat trend per game over 4 weeks, 12 weeks or 6 months",
      "Before and after any event, such as cleaned dust filters",
      "Every part at a glance: cooler, no change, or higher",
    ],
  },
  {
    id: "library",
    label: "Library",
    dark: "/images/library-dark.webp",
    light: "/images/library-light.webp",
    w: 1440,
    h: 1000,
    alt: "The Gamer Buddy library with game covers, search and filters for favourites and recently played",
    title: "Your games, one tidy shelf",
    body: "Import from Steam or add a game by hand. Search, favourite, and jump straight into a game's page.",
    points: [
      "Steam import reads files on your PC, with no Steam login",
      "Filters for All, Favourites and Recently played",
      "Launcher games can follow the real game process",
    ],
  },
  {
    id: "shortcuts",
    label: "Shortcuts",
    dark: "/images/shortcuts-dark.webp",
    light: "/images/shortcuts-light.webp",
    w: 1440,
    h: 1225,
    alt: "The shortcuts page listing global and in-app shortcuts with key caps and on and off switches",
    title: "Hands stay on the game",
    body: "Global shortcuts work from inside any game. Change a key, switch one off, or turn them all off.",
    points: [
      "Ctrl Shift H hides the stats, Ctrl Shift O dismisses a pop-up",
      "Mark this moment drops a note on the session graph",
      "If another app already owns a key, Gamer Buddy says so",
    ],
  },
];

export const compare = [
  { a: 'Shows "62 °C".', b: "Shows 62 °C, Safe, limit 83 °C. Status is always a word plus a colour." },
  { a: "Forgets everything when the game closes.", b: "Keeps every session. Trends over 4 weeks, 12 weeks and 6 months." },
  { a: "A red line you have to interpret.", b: 'One sentence and one next step: "Neon Drift runs 6 °C cooler since you cleaned your PC."' },
  { a: "You guess whether cleaning helped.", b: "Log the event and see before and after: 76 °C down to 70 °C in the sample data." },
  { a: "Pop-ups that grab the game.", b: 'Pop-ups never take focus. "Quiet for 1 hour" is always one click away.' },
  { a: "Throttling hides in the noise.", b: "Slowdowns are detected and counted per week, per game." },
];

export const moods = [
  { id: "watching", name: "Watching", img: "/images/axo-watch.webp", when: "Waiting for a game. Everything is fine.", say: "All quiet. Have fun out there.", color: "var(--cyan)" },
  { id: "cheering", name: "Cheering", img: "/images/axo-cheer.webp", when: "Good session, break taken, timer finished.", say: "Time's up. That was a good one.", color: "var(--good)" },
  { id: "worried", name: "Worried", img: "/images/axo-worry.webp", when: "A part ran hot or memory is nearly full.", say: "Your graphics card ran hot. Want to look at it together?", color: "var(--warm)" },
  { id: "sleeping", name: "Sleeping", img: "/images/axo-sleep.webp", when: "Idle, quiet hours, or alerts muted.", say: "Nothing is running. I'll be here.", color: "var(--violet)" },
];

export const stack = [
  ".NET and WPF",
  "SQLite",
  "ScottPlot charts",
  "LibreHardwareMonitor sensors",
  "Windows ETW frame events",
  "Inno Setup installer",
  "Space Grotesk and Inter",
];

export const personas = [
  { name: "The just-play gamer", need: "Wants one clear signal and zero homework.", built: "Status words (Safe, Hot), Axo's mood and a verdict in one sentence." },
  { name: "The worried upgrader", need: "Paid for a new card and fears it runs too hot.", built: "Limits per part, alerts that wait, slowdown counts per week." },
  { name: "The tinkerer", need: "Cleans dust, swaps drivers and wants proof it worked.", built: "Logged events, before and after, 6-month trends and report export." },
];

export const rules = [
  { t: "Words before numbers", d: "Status is always a word plus colour (Safe, Warm, Hot), never colour alone." },
  { t: "Never in the way", d: "A small overlay and pop-ups that keep the game focused, two on screen at most." },
  { t: "Memory over metrics", d: "Every session is saved and rolled up so a month of play turns into a trend." },
  { t: "A character that carries mood", d: "Axo shows watching, cheering, worried or sleeping, and always says it in words too." },
  { t: "Honest verdicts", d: 'No claim without enough sessions. The app says "not enough data" instead of guessing.' },
  { t: "Accessible by default", d: "Targets of 44 px or more, text contrast of 4.5:1, a visible focus ring, and reduced motion respected." },
];

export const path = [
  "FPS that always shows",
  "Design system in the app",
  "Timer and shortcuts",
  "Trends, verdicts, idle",
  "Library features",
  "Installer and updates",
  "Branding assets",
  "Ship to friends",
];

export const swatchesDark = ["#0B0F1A", "#121828", "#1A2236", "#2B3554", "#4CC9FF", "#FFB020", "#FF6B81", "#3DDC97", "#A99BFF"];
export const swatchesLight = ["#F3F5FA", "#FFFFFF", "#EAEEF7", "#C5CDE0", "#0B63E5", "#8F5200", "#BE1E3A", "#0B7547", "#5434D0"];

export const changelog = [
  {
    version: "1.0.0 demo",
    date: "In testing",
    notes: [
      "Live overlay with FPS, 1% low, GPU and CPU heat and load, and memory",
      "Heat alerts that stay until you answer, with Solved, Ignore and See graph",
      "Game library with Steam import and per-game pages",
      "Session timer with a finish pop-up and + 10 min",
      "Health trends, before and after events, slowdown counts and a play-day heatmap",
      "Global shortcuts you can rebind, light and dark themes, and Axo's four moods",
      "Self-contained installer and an in-app Send feedback button",
    ],
  },
];
