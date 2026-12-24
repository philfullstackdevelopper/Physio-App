"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/** Un bout de code à copier (page « Fiches patients »). Les textes viennent de la page. */
export default function CopyCode({ code, label, copy, copied }: { code: string; label: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const showDone = () => {
    setDone(true);
    setTimeout(() => setDone(false), 2000);
  };
  return (
    <div className="mt-6">
      <textarea
        ref={field}
        readOnly
        aria-label={label}
        value={code}
        rows={9}
        onFocus={(e) => e.currentTarget.select()}
        className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-700"
      />
      <button
        type="button"
        onClick={() => {
          // Presse-papiers refusé par le navigateur : on sélectionne le code et on tente l'ancienne copie.
          const fallback = () => {
            field.current?.select();
            if (document.execCommand("copy")) showDone();
          };
          if (navigator.clipboard) navigator.clipboard.writeText(code).then(showDone, fallback);
          else fallback();
        }}
        className="mt-3 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 font-medium text-white transition hover:bg-blue-700 active:scale-95"
      >
        {done ? <Check className="h-4 w-4" strokeWidth={2} /> : <Copy className="h-4 w-4" strokeWidth={2} />}
        {done ? copied : copy}
      </button>
    </div>
  );
}
