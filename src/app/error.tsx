"use client";

import PageShell from "@/components/PageShell";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <PageShell eyebrow="Something broke" title={<>Your buddy tripped <span className="it" style={{ color: "var(--blue)" }}>over a cable.</span></>} lead="That was our mistake, not yours. Try again, and if it keeps happening, tell us." mood="worry">
      <button type="button" className="btn btn-blue" onClick={reset}>
        Try again
      </button>
    </PageShell>
  );
}
