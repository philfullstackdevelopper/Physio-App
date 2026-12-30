"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { sendAccessEmail } from "./accessEmail";

const SENT_KEY = "ep-access-email";

/** Envoie l'e-mail une fois, tout seul, puis sur demande ; et relit l'état de
 *  l'accès quand la personne revient dans l'appli. */
export default function AccessEmailStep({ labels }: { labels: { sent: string; failed: string; resend: string; sending: string; done: string } }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sent" | "failed">("idle");
  const [pending, start] = useTransition();

  const send = useCallback(
    () =>
      start(async () => {
        const { ok } = await sendAccessEmail().catch(() => ({ ok: false }));
        setState(ok ? "sent" : "failed");
        try {
          if (ok) localStorage.setItem(SENT_KEY, "1");
        } catch {
          // Stockage bloqué : il repartira à la prochaine ouverture, au plus 3 par heure.
        }
      }),
    [],
  );

  useEffect(() => {
    let already = false;
    try {
      already = !!localStorage.getItem(SENT_KEY);
    } catch {
      // Stockage illisible : on envoie.
    }
    const id = already ? undefined : window.setTimeout(send, 0);
    const back = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    document.addEventListener("visibilitychange", back);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener("visibilitychange", back);
    };
  }, [router, send]);

  return (
    <>
      <p role="status" className={`mt-3 min-h-5 text-sm ${state === "failed" ? "text-danger" : "text-ok"}`}>
        {pending ? labels.sending : state === "sent" ? labels.sent : state === "failed" ? labels.failed : ""}
      </p>
      <div className="mt-3 flex flex-col gap-2">
        <button type="button" onClick={() => router.refresh()} className="rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
          {labels.done}
        </button>
        <button type="button" onClick={send} disabled={pending} className="rounded-full border border-line px-4 py-2.5 text-sm font-medium text-ink hover:bg-app-bg disabled:opacity-60">
          {labels.resend}
        </button>
      </div>
    </>
  );
}
