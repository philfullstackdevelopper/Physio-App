"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/require-user";
import { isAdminEmail } from "@/lib/admin";
import { deleteKineCall, listKineCalls, markKineCallDone } from "@/lib/db/admin";
import { agendaConnected, cancelCallEvent, disconnect } from "@/lib/googleAgenda";

// Appels réservés sur /kine. Réservé à l'administrateur.
async function run(formData: FormData, action: (id: string) => Promise<void>) {
  const user = await requireUser(await createClient());
  if (!isAdminEmail(user.email)) redirect("/");
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await action(id);
  revalidatePath("/admin");
}

export async function callDone(formData: FormData) {
  await run(formData, markKineCallDone);
}

export async function removeCall(formData: FormData) {
  await run(formData, async (id) => {
    // Appel à venir : Google annule le rendez-vous et prévient le kiné. S'il ne
    // répond pas, l'appel reste dans la liste pour pouvoir réessayer.
    const row = (await listKineCalls()).find((r) => r.id === id);
    if (row && new Date(row.slot).getTime() > Date.now() && (await agendaConnected())) {
      try {
        await cancelCallEvent(id);
      } catch (e) {
        console.error("[admin] rendez-vous Google non annulé", e);
        redirect("/admin?agenda=annulation#appels");
      }
    }
    await deleteKineCall(id);
  });
}

export async function disconnectAgenda() {
  const user = await requireUser(await createClient());
  if (!isAdminEmail(user.email)) redirect("/");
  await disconnect();
  redirect("/admin#appels");
}
