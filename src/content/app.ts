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
    dark: "/images/app-home-dark.webp",
    light: "/images/app-home-light.webp",
    w: 1440,
    h: 1000,
    alt: "Gamer Buddy home screen: continue playing Neon Drift, live graphics card, processor and memory readings, a health score and a row of games",
    title: "Before you play",
    body: "Open it and know how your PC is, in one glance. Pick up where you left off and hear what your buddy noticed.",
    points: [
      "Live graphics card, processor and memory readings next to a health score",
      "If a game is already running when you open the app, it says so and takes you back to it",
      "A play-time goal for the day, and the latest sessions with a plain verdict",
    ],
  },
  {
    id: "game",
    label: "Game page",
    dark: "/images/app-game-dark.webp",
    light: "/images/app-game-light.webp",
    w: 1440,
    h: 1574,
    alt: "A game page with total hours, average FPS, peak temperature, slowdowns, a heat chart for the game, a smoothness score and the best session",
    title: "Every game has a story",
    body: "See how each session went, set a timer, and check your PC before you press play.",
    points: [
      "A pre-flight check: graphics card heat and free memory before you start",
      "Heat in this game over the weeks, with a marker for things you changed",
      "A smoothness score, and the on-screen numbers you can place and style per game",
    ],
  },
  {
    id: "health",
    label: "Health",
    dark: "/images/app-health-dark.webp",
    light: "/images/app-health-light.webp",
    w: 1440,
    h: 2239,
    alt: "The PC health page with a health score, a heat story chart, a to-do list, a before and after comparison, the games that heat the PC most and a play-day heatmap",
    title: "The diary pays off here",
    body: "Weeks and months of sessions turn into trends. Log a clean-up or a new driver and see whether it helped.",
    points: [
      "Heat trend over 4 weeks, 3 months or 6 months, for each part",
      "Before and after any change you log, such as cleaned dust filters",
      "A short to-do list, and which games heat your PC the most",
    ],
  },
  {
    id: "library",
    label: "Library",
    dark: "/images/app-library-dark.webp",
    light: "/images/app-library-light.webp",
    w: 1440,
    h: 1289,
    alt: "The Gamer Buddy library with a launcher watch row, filters, sorting and game covers with heat labels",
    title: "Your games, one tidy shelf",
    body: "It finds games from your launchers, or you add one by picking its file or its folder. Favourites always come first.",
    points: [
      "Looks through Steam, Epic, GOG, Ubisoft Connect and the EA app when you open it, if you want",
      "Pick a game's folder and it guesses the right file, which you confirm",
      "Filters for favourites, this week, runs hot and never played",
    ],
  },
  {
    id: "shortcuts",
    label: "Shortcuts",
    dark: "/images/app-shortcuts-dark.webp",
    light: "/images/app-shortcuts-light.webp",
    w: 1440,
    h: 1490,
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
  { a: 'Shows "62 °C".', b: "Shows 62 °C, safe, limit 83 °C. Status is always a word plus a colour." },
  { a: "Forgets everything when the game closes.", b: "Keeps every session. Trends over 4 weeks, 3 months and 6 months." },
  { a: "A red line you have to interpret.", b: "One sentence and one next step, like \"Your processor is slowly getting hotter. Clean the cooler first.\"" },
  { a: "You guess whether cleaning helped.", b: "Log the change and see the temperature before and after it." },
  { a: "Pop-ups that grab the game.", b: 'Pop-ups never take focus. "Quiet for 1 hour" is always one click away.' },
  { a: "Throttling hides in the noise.", b: "Slowdowns are detected and counted for each game." },
];

export type Buddy = "volt" | "nova";

export const buddies: { id: Buddy; name: string; line: string }[] = [
  { id: "volt", name: "Volt", line: "A hexagon core, lime to cyan." },
  { id: "nova", name: "Nova", line: "A diamond core, pink to violet." },
];

export const moods = [
  { id: "watching", name: "Watching", when: "Waiting for a game. Everything is fine.", say: "All quiet. Have fun out there.", color: "var(--cyan)" },
  { id: "cheering", name: "Cheering", when: "Good session, break taken, timer finished.", say: "Time's up. That was a good one.", color: "var(--good)" },
  { id: "worried", name: "Worried", when: "A part ran hot or memory is nearly full.", say: "Your graphics card ran hot. Want to look at it together?", color: "var(--warm)" },
  { id: "sleeping", name: "Sleeping", when: "Idle, quiet hours, or alerts muted.", say: "Nothing is running. I'll be here.", color: "var(--violet)" },
];

export const stack = [
  ".NET and WPF",
  "WebView2 screens",
  "SQLite",
  "LibreHardwareMonitor sensors",
  "Windows frame events (ETW)",
  "Inno Setup installer",
  "Bahnschrift and Segoe UI",
];

export const personas = [
  { name: "The just-play gamer", need: "Wants one clear signal and zero homework.", built: "Status words (safe, hot), the buddy's mood and a verdict in one sentence." },
  { name: "The worried upgrader", need: "Paid for a new card and fears it runs too hot.", built: "Limits per part, alerts that wait, slowdown counts for each game." },
  { name: "The tinkerer", need: "Cleans dust, swaps drivers and wants proof it worked.", built: "Logged changes, before and after, 6-month trends and a health report." },
];

export const rules = [
  { t: "Words before numbers", d: "Status is always a word plus colour (safe, warm, hot), never colour alone." },
  { t: "Never in the way", d: "See-through numbers over the game and pop-ups that never take focus, two on screen at most." },
  { t: "Memory over metrics", d: "Every session is saved so a month of play turns into a trend." },
  { t: "A character that carries mood", d: "The buddy shows watching, cheering, worried or sleeping, and always says it in words too." },
  { t: "Honest verdicts", d: 'No claim without enough sessions. The app says "not enough data" instead of guessing.' },
  { t: "Accessible by default", d: "Large targets, readable contrast, a visible focus ring, and reduced motion respected." },
];

export const path = [
  "FPS that always shows",
  "Screens built from the design",
  "Timer and shortcuts",
  "Trends, verdicts, idle",
  "Library and game finding",
  "Installer and updates",
  "New logo and brand",
  "Ship to friends",
];

export const swatchesDark = ["#07080C", "#11141E", "#191D2A", "#C8FF3D", "#4FD8FF", "#B7A3FF", "#3EE6A8", "#FFB547", "#FF6577"];
export const swatchesLight = ["#EDEFF5", "#FFFFFF", "#F0F2F8", "#3D6100", "#00648A", "#5033C4", "#08704D", "#855000", "#B31B36"];

export const changelog = [
  {
    version: "0.1.0",
    date: "In testing",
    notes: [
      "New design and logo: two buddies, Volt and Nova, that show four moods",
      "See-through numbers over the game: FPS, 1% low, graphics card and processor heat, and memory",
      "Notices a game that is already running when you open the app",
      "Heat alerts that stay until you answer them",
      "Library that finds games from your launchers, or add one by its file or folder",
      "Game pages, session timer, break reminders and shortcuts you can change",
      "Health trends, before and after changes, slowdown counts and a play-day heatmap",
      "Light and dark themes",
      "Setup program that runs the app with the administrator rights FPS needs",
      "Daily check for a newer version",
    ],
  },
];
