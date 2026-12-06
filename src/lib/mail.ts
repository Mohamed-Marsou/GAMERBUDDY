import { site } from "@/config/site";
import { escapeHtml, type DemoInput } from "@/lib/demo";

type Mail = { to: string; subject: string; html: string; text: string; replyTo?: string };

async function send(mail: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.DEMO_FROM_EMAIL;
  if (!key || !from) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [mail.to], subject: mail.subject, html: mail.html, text: mail.text, reply_to: mail.replyTo }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Email provider answered ${res.status}`);
  return true;
}

function shell(body: string): string {
  return `<div style="background:#0B0F1A;padding:32px 16px;font-family:Arial,Helvetica,sans-serif"><div style="max-width:560px;margin:0 auto;background:#121828;border:1px solid #2B3554;border-radius:16px;padding:32px;color:#EEF2FF;line-height:1.6">${body}<p style="margin:32px 0 0;color:#A9B4D0;font-size:13px">${site.name} &middot; ${escapeHtml(site.tagline)}</p></div></div>`;
}

export async function sendDemoEmails(input: DemoInput): Promise<{ delivered: boolean }> {
  const to = process.env.DEMO_TO_EMAIL;
  const first = input.name.split(" ")[0];
  const download = process.env.DEMO_DOWNLOAD_URL;

  const team: Mail | null = to
    ? {
        to,
        replyTo: input.email,
        subject: `Demo request: ${input.name}`,
        text: `Name: ${input.name}\nEmail: ${input.email}\nWindows: ${input.windows}\nGPU: ${input.gpu || "-"}\nGames: ${input.games || "-"}`,
        html: shell(
          `<h1 style="margin:0 0 16px;font-size:22px">New demo request</h1><p><b>Name:</b> ${escapeHtml(input.name)}<br><b>Email:</b> ${escapeHtml(input.email)}<br><b>Windows:</b> ${escapeHtml(input.windows)}<br><b>Graphics card:</b> ${escapeHtml(input.gpu || "-")}<br><b>Games:</b> ${escapeHtml(input.games || "-")}</p>`,
        ),
      }
    : null;

  const link = download
    ? `<p><a href="${escapeHtml(download)}" style="display:inline-block;background:#4CC9FF;color:#031422;padding:12px 20px;border-radius:10px;text-decoration:none;font-weight:bold">Download the demo</a></p>`
    : `<p>We are preparing your installer and will send it to this address shortly.</p>`;

  const visitor: Mail = {
    to: input.email,
    subject: `Your ${site.name} demo request`,
    text: `Hi ${first}, thanks for asking for the ${site.name} demo. ${download ? `Download it here: ${download}` : "We will email your installer shortly."} Windows may show a SmartScreen warning: click More info, then Run anyway.`,
    html: shell(
      `<h1 style="margin:0 0 16px;font-size:24px">Hi ${escapeHtml(first)}, Axo got your request.</h1><p>Thanks for asking for the ${site.name} demo.</p>${link}<p style="color:#A9B4D0">Windows may show a SmartScreen warning because the installer is not code-signed yet. Click <b>More info</b>, then <b>Run anyway</b>.</p>`,
    ),
  };

  const results = await Promise.all([team ? send(team) : Promise.resolve(false), send(visitor)]);
  return { delivered: results.some(Boolean) };
}
