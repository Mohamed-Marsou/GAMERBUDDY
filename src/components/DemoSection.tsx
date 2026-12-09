"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { WINDOWS_OPTIONS, validate, type DemoErrors, type DemoInput } from "@/lib/demo";
import s from "./DemoSection.module.scss";

const empty: DemoInput = { name: "", email: "", gpu: "", windows: "Windows 11", games: "", agree: true };

export default function DemoSection() {
  const router = useRouter();
  const [v, setV] = useState<DemoInput>(empty);
  const [errors, setErrors] = useState<DemoErrors>({});
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState("");
  const [trap, setTrap] = useState("");
  const started = useRef(Date.now());

  const set = <K extends keyof DemoInput>(k: K, val: DemoInput[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const found = validate({ ...v, name: v.name.trim(), email: v.email.trim().toLowerCase() });
    setErrors(found);
    setFail("");
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, website: trap, t: started.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        try {
          sessionStorage.setItem("gb-demo", JSON.stringify({ name: v.name.trim(), email: v.email.trim() }));
        } catch {}
        router.push("/thank-you");
        return;
      }
      if (data.errors) setErrors(data.errors);
      setFail(data.error ?? "Something went wrong. Please try again.");
    } catch {
      setFail("We could not reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="demo" className={`section ${s.section}`} aria-labelledby="demo-title">
      <div className={`container ${s.grid}`}>
        <div className={s.copy} data-reveal>
          <span className="eyebrow" style={{ color: "var(--cyan)" }}>
            Try it first
          </span>
          <h2 id="demo-title" className="h2">
            Request the demo. <span className="it" style={{ color: "var(--pink)" }}>Meet your buddy on your own PC.</span>
          </h2>
          <p className="lead" style={{ color: "var(--muted)" }}>
            Tell us a little about your setup. We read every request and send the installer by email.
          </p>
          <ol className={s.steps}>
            <li><b>01</b>The Windows setup file, self-contained, around 56 MB.</li>
            <li><b>02</b>A 5-line guide, including the Windows &ldquo;More info, Run anyway&rdquo; step.</li>
            <li><b>03</b>A plain log file you can email us if something goes wrong. Errors only, no game history.</li>
          </ol>
        </div>

        <form className={`card-dark ${s.form}`} onSubmit={onSubmit} noValidate data-reveal style={{ ["--d" as string]: "120ms" }}>
          <Field id="f-name" label="Your name" error={errors.name}>
            <input id="f-name" className={s.input} type="text" autoComplete="name" placeholder="Alex" value={v.name} maxLength={80} aria-invalid={!!errors.name} aria-describedby={errors.name ? "f-name-err" : undefined} onChange={(e) => set("name", e.target.value)} />
          </Field>
          <Field id="f-email" label="Email" error={errors.email}>
            <input id="f-email" className={s.input} type="email" autoComplete="email" placeholder="you@example.com" value={v.email} maxLength={120} aria-invalid={!!errors.email} aria-describedby={errors.email ? "f-email-err" : undefined} onChange={(e) => set("email", e.target.value)} />
          </Field>
          <div className={s.two}>
            <Field id="f-gpu" label="Graphics card" optional>
              <input id="f-gpu" className={s.input} type="text" placeholder="e.g. RTX 3060" value={v.gpu} maxLength={80} onChange={(e) => set("gpu", e.target.value)} />
            </Field>
            <Field id="f-windows" label="Windows">
              <select id="f-windows" className={s.input} value={v.windows} onChange={(e) => set("windows", e.target.value)}>
                {WINDOWS_OPTIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
          </div>
          <Field id="f-games" label="Games you play most" optional>
            <textarea id="f-games" className={s.input} rows={3} placeholder="Neon Drift, Iron Frontier..." value={v.games} maxLength={300} onChange={(e) => set("games", e.target.value)} />
          </Field>

          <div className={s.trap} aria-hidden="true">
            <label>
              Leave this empty
              <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
            </label>
          </div>

          <div>
            <label className={s.check}>
              <input id="f-agree" type="checkbox" checked={v.agree} onChange={(e) => set("agree", e.target.checked)} aria-invalid={!!errors.agree} />
              <span>
                I agree to receive the demo and one follow-up email. We only use this to send the demo. See the <a href="/privacy">privacy policy</a>.
              </span>
            </label>
            {errors.agree && <p className={s.err} id="f-agree-err" role="alert">{errors.agree}</p>}
          </div>

          {fail && <p className={`${s.err} ${s.box}`} role="alert">{fail}</p>}

          <button type="submit" className={`btn btn-cyan ${s.submit}`} disabled={busy}>
            {busy ? (
              <>
                <span className={s.spin} aria-hidden="true" /> Sending...
              </>
            ) : (
              <>
                Send my request
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
                </svg>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div className={s.field}>
      <label htmlFor={id}>
        {label} {optional && <span>(optional)</span>}
      </label>
      {children}
      {error && (
        <p className={s.err} id={`${id}-err`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
