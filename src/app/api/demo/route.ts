import { NextResponse } from "next/server";
import { normalise, validate } from "@/lib/demo";
import { sendDemoEmails } from "@/lib/mail";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const LIMIT = 5;

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again in an hour." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const raw = (body ?? {}) as Record<string, unknown>;
  // Honeypot and minimum fill time: bots answer instantly or fill hidden fields.
  const filledIn = Date.now() - Number(raw.t ?? 0);
  if (typeof raw.website === "string" && raw.website !== "") {
    return NextResponse.json({ ok: true });
  }
  if (!Number.isFinite(filledIn) || filledIn < 2500) {
    return NextResponse.json({ ok: false, error: "That was quick. Please try again." }, { status: 400 });
  }

  const input = normalise(raw);
  const errors = validate(input);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  try {
    const { delivered } = await sendDemoEmails(input);
    if (!delivered) {
      // Email is not configured yet: keep the request visible in the server log.
      console.info("[demo-request]", JSON.stringify({ at: new Date().toISOString(), ...input }));
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[demo-request] email failed", error instanceof Error ? error.message : error);
    console.info("[demo-request]", JSON.stringify({ at: new Date().toISOString(), ...input }));
    return NextResponse.json({ ok: false, error: "We could not send the email. Please try again or write to us." }, { status: 502 });
  }
}
