"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { sendAccessEmail } from "./accessEmail";

type State = "idle" | "sent" | "failed" | "limited" | "notYet";
type Labels = Record<Exclude<State, "idle"> | "resend" | "sending" | "done", string>;

/** Envoie l'e-mail une fois, tout seul, puis sur demande ; et relit l'état de
 *  l'accès quand la personne revient dans l'appli (l'écran disparaît alors). */
export default function AccessEmailStep({ email, labels }: { email: string; labels: Labels }) {
  const router = useRouter();
  const [state, setState] = useState<State>("idle");
  const [sending, startSend] = useTransition();
  const [checking, startCheck] = useTransition();
  // Une marque par compte : un téléphone peut servir à deux patients.
  const sentKey = `ep-access-email:${email}`;

  const send = useCallback(
    () =>
      startSend(async () => {
        const r: { ok: boolean; limited?: boolean } = await sendAccessEmail().catch(() => ({ ok: false }));
        setState(r.ok ? "sent" : r.limited ? "limited" : "failed");
        try {
          if (r.ok) localStorage.setItem(sentKey, "1");
        } catch {
          // Stockage bloqué : il repartira à la prochaine ouverture, au plus 3 par heure.
        }
      }),
    [sentKey],
  );

  useEffect(() => {
    let already = false;
    try {
      already = !!localStorage.getItem(sentKey);
    } catch {
      // Stockage illisible : on envoie.
    }
    const id = window.setTimeout(() => (already ? setState("sent") : send()), 0);
    const back = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    document.addEventListener("visibilitychange", back);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener("visibilitychange", back);
    };
  }, [router, send, sentKey]);

  return (
    <>
      <p role="status" className={`mt-3 min-h-5 text-sm ${state === "failed" || state === "limited" ? "text-danger" : state === "notYet" ? "text-ink" : "text-ok"}`}>
        {sending ? labels.sending : state === "idle" ? "" : labels[state]}
      </p>
      <div className="mt-3 flex flex-col gap-2">
        <button
          type="button"
          disabled={checking}
          onClick={() =>
            startCheck(() => {
              setState("notYet");
              router.refresh();
            })
          }
          className="rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
        >
          {labels.done}
        </button>
        <button type="button" onClick={send} disabled={sending} className="rounded-full border border-line px-4 py-2.5 text-sm font-medium text-ink hover:bg-app-bg disabled:opacity-60">
          {labels.resend}
        </button>
      </div>
    </>
  );
}
