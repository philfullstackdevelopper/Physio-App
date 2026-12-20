"use server";

import { getTranslations } from "next-intl/server";
import { mockData } from "./mock";

// Actions factices de l'aperçu /prototypes/kine-telephone : elles ne touchent
// à aucune donnée, elles répondent juste « désactivé ».

export async function noopResult(): Promise<{ error: string }> {
  const t = await getTranslations("demo");
  return { error: t("actionDisabled") };
}

/** Fil de messages d'un patient fictif : les fenêtres de conversation de la
 *  démo montrent les mêmes messages que l'écran « Messages ». */
export async function demoThread(patientId: string) {
  const t = await getTranslations("demo.samples");
  return { thread: mockData(t).threadFor(patientId) };
}

export async function noopVoid(): Promise<void> {}

/** « Rendre public » en démo : répond comme l'appli, sans rien enregistrer. */
export async function noopPublish(): Promise<{ ok: true }> {
  return { ok: true };
}
