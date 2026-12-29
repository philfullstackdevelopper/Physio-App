"use client";

import { useEffect, useRef } from "react";
import { DEMO_INTENT_KEY } from "@/lib/signup/demoIntent";

/** Champ caché de l'inscription : ce que le kiné faisait dans la démo (lib/signup/demoIntent.ts). */
export default function DemoIntentField() {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    try {
      if (ref.current) ref.current.value = sessionStorage.getItem(DEMO_INTENT_KEY) ?? "";
    } catch {
      /* stockage indisponible : arrivée sur l'accueil */
    }
  }, []);
  return <input ref={ref} type="hidden" name="suite" defaultValue="" />;
}
