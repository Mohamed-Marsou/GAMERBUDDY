export type DemoInput = {
  name: string;
  email: string;
  gpu: string;
  windows: string;
  games: string;
  agree: boolean;
};

export type DemoErrors = Partial<Record<keyof DemoInput, string>>;

export const WINDOWS_OPTIONS = ["Windows 11", "Windows 10", "Not sure"] as const;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max) : "";
}

export function normalise(raw: unknown): DemoInput {
  const r = (raw ?? {}) as Record<string, unknown>;
  const win = clean(r.windows, 20);
  return {
    name: clean(r.name, 80),
    email: clean(r.email, 120).toLowerCase(),
    gpu: clean(r.gpu, 80),
    windows: (WINDOWS_OPTIONS as readonly string[]).includes(win) ? win : "Not sure",
    games: clean(r.games, 300),
    agree: r.agree === true,
  };
}

export function validate(input: DemoInput): DemoErrors {
  const errors: DemoErrors = {};
  if (input.name.length < 2) errors.name = "Please add your name so your buddy knows who to greet.";
  if (!EMAIL.test(input.email)) errors.email = "That email looks incomplete. Check it and try again.";
  if (!input.agree) errors.agree = "Please tick the box so we can send the demo.";
  return errors;
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}
