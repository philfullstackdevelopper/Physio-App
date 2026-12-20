"use client";

// Minuteur d'un maintien (« 30 s ») ou d'une durée (« 10 min »). Il compte à
// partir de l'heure de fin, pas de battements : il reste juste quand le
// téléphone met la page en veille. Pas de son (vidéos muettes aussi), une
// vibration à la fin là où le téléphone le permet.

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Square, Timer } from "lucide-react";

function clock(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default function ExerciseTimer({ seconds, onDone }: { seconds: number; onDone?: () => void }) {
  const t = useTranslations("exercise.session");
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [left, setLeft] = useState(seconds);
  const [finished, setFinished] = useState(false);
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  });

  useEffect(() => {
    if (endsAt == null) return;
    // Écran allumé pendant le décompte (ignoré si le navigateur refuse).
    let lock: { release: () => Promise<void> } | null = null;
    let stopped = false;
    navigator.wakeLock
      ?.request("screen")
      .then((l) => {
        if (stopped) void l.release();
        else lock = l;
      })
      .catch(() => {});
    const id = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setLeft(remaining);
      if (remaining > 0) return;
      clearInterval(id);
      setEndsAt(null);
      setFinished(true);
      navigator.vibrate?.([200, 100, 200]);
      doneRef.current?.();
    }, 250);
    return () => {
      stopped = true;
      clearInterval(id);
      void lock?.release().catch(() => {});
    };
  }, [endsAt]);

  const running = endsAt != null;
  const toggle = () => {
    setFinished(false);
    setLeft(seconds);
    setEndsAt(running ? null : Date.now() + seconds * 1000);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl border text-sm font-semibold tabular-nums max-sm:mt-2 short:mt-2 ${
        running ? "border-blue-600 bg-blue-50 text-blue-800" : finished ? "border-ok bg-ok-soft text-ok" : "border-slate-300 bg-white text-slate-700 hover:border-blue-400"
      }`}
    >
      {running ? <Square className="h-4 w-4" strokeWidth={2} /> : finished ? <Check className="h-4 w-4" strokeWidth={2.5} /> : <Timer className="h-4 w-4" strokeWidth={2} />}
      <span aria-live={running ? "off" : "polite"}>
        {running ? t("timerStop", { time: clock(left) }) : finished ? t("timerDone") : t("timerStart", { time: clock(seconds) })}
      </span>
    </button>
  );
}
