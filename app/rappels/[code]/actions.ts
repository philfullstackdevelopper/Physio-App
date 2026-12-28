"use server";

import { redirect } from "next/navigation";
import { setRemindersStopped } from "@/lib/patient/reminderStop";

async function change(code: string, stopped: boolean): Promise<never> {
  let state = "erreur";
  try {
    if (await setRemindersStopped(code, stopped)) state = stopped ? "arret" : "reprise";
  } catch (e) {
    console.error("réglage des rappels impossible", e instanceof Error ? e.message : e);
  }
  redirect(`/rappels/${encodeURIComponent(code)}?etat=${state}`);
}

export async function stopReminders(code: string) {
  await change(code, true);
}

export async function resumeReminders(code: string) {
  await change(code, false);
}
