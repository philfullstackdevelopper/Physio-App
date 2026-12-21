"use server";

import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { getLocale, getTranslations } from "next-intl/server";
import { getPool } from "@/lib/db/pool";
import { alertDiscord } from "@/lib/alerts/discord";
import { trackServer } from "@/lib/analytics/serverTrack";
import { clientIp, createRateLimiter } from "@/lib/rateLimit";
import { sendPlainEmail } from "@/lib/email/send";
import { agendaBusy, agendaConnected, createCallEvent } from "@/lib/googleAgenda";
import { callDate, callIcs, callSource, callTime, cleanPhone, openDays, videoRoom } from "@/lib/kineCalls";

// Réservation du premier appel (/kine). Base : migration 0104. Discord et
// PostHog ne reçoivent ni e-mail ni téléphone.

export type BookingState = {
  /**
   * `invited` : Google a créé le rendez-vous et envoyé l'invitation. Sinon, secours :
   * `mailed` (notre e-mail est parti) et `link` (null : appel par téléphone).
   */
  booked?: { slot: string; email: string; phone: string; invited: boolean; mailed: boolean; link: string | null };
  email?: string;
  phone?: string;
  /** Heures prises par quelqu'un d'autre entre-temps : retirées de la liste. */
  lost?: string[];
  errors?: { email?: string; phone?: string; form?: string };
};

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const MAIL_WAIT_MS = 8_000;

/** Confirmation au kiné, avec le lien vidéo et le rendez-vous joint (copie à Philippe). */
async function sendConfirmation(slot: string, email: string, phone: string, link: string | null): Promise<boolean> {
  const t = await getTranslations("home.kineCall.mail");
  const locale = await getLocale();
  const when = { date: callDate(slot, locale), time: callTime(slot, locale) };
  const text = [
    t("hello"),
    t("when", when),
    link ? t("video", { link }) : t("phone", { phone }),
    t("prepare"),
    t("change"),
    t("sign"),
  ].join("\n\n");
  const sent = sendPlainEmail({
    to: email,
    subject: t("subject", when),
    text,
    ics: callIcs(slot, t("event"), link),
    copy: true,
  });
  // Boîte lente : on n'attend pas, le lien s'affiche alors sur la page.
  return Promise.race([sent, new Promise<boolean>((r) => setTimeout(() => r(false), MAIL_WAIT_MS))]);
}

/**
 * Rendez-vous Google avec lien Meet ; Google écrit au kiné. Null si l'agenda
 * n'est pas relié ou ne répond pas : la confirmation de secours prend le relais.
 */
async function inviteWithGoogle(callId: string, slot: string, email: string, phone: string) {
  if (!(await agendaConnected())) return null;
  const t = await getTranslations("home.kineCall.mail");
  try {
    return await createCallEvent({
      callId,
      slot,
      email,
      title: t("event"),
      description: [t("prepare"), t("backup", { phone }), t("change")].join("\n\n"),
    });
  } catch (e) {
    console.error("[kine] rendez-vous Google non créé", e);
    await alertDiscord(
      `⚠️ **Appel du ${callDate(slot, "fr")} à ${callTime(slot, "fr")} : Google Agenda n'a pas répondu.** Vérifie s'il est dans ton agenda, sinon crée-le à la main. Coordonnées dans /admin, « Appels réservés ».`,
    );
    return null;
  }
}

const limiter = createRateLimiter({ limit: 10, windowMs: 10 * 60_000 });

export async function bookCall(prev: BookingState, form: FormData): Promise<BookingState> {
  const t = await getTranslations("home.kineCall.form.errors");
  const email = String(form.get("email") ?? "").trim().toLowerCase().slice(0, 254);
  const typed = String(form.get("phone") ?? "").trim().slice(0, 40);
  const slot = String(form.get("slot") ?? "");
  const back: BookingState = { email, phone: typed, lost: prev.lost };

  // Champ piège invisible : seul un robot le remplit.
  if (String(form.get("website") ?? "") !== "") return { ...back, errors: { form: t("failed") } };
  const phone = cleanPhone(typed);
  const errors = { email: EMAIL.test(email) ? undefined : t("email"), phone: phone ? undefined : t("phone") };
  if (!phone || errors.email) return { ...back, errors };
  if (!limiter.allow(clientIp(await headers()))) return { ...back, errors: { form: t("busy") } };

  const lost: BookingState = { ...back, lost: [...(prev.lost ?? []), slot], errors: { form: t("taken") } };
  // Seulement une heure que la page propose vraiment (et pas déjà passée).
  let agenda: Awaited<ReturnType<typeof agendaBusy>> = [];
  try {
    agenda = await agendaBusy(true);
  } catch (e) {
    console.error("[kine] agenda indisponible", e);
  }
  if (!openDays(Date.now(), [], agenda).some((d) => d.slots.includes(slot))) return lost;

  const source = callSource(form.get("source"));
  const callId = randomUUID();
  try {
    const { rows } = await getPool().query<{ result: string }>(
      "select internal.kine_call_book($1, $2, $3, $4, $5, $6) as result",
      [callId, slot, email, phone, source, await getLocale()],
    );
    const result = rows[0]?.result;
    if (result === "taken") return lost;
    if (result !== "ok") return { ...back, errors: { form: t(result === "busy" ? "busy" : "failed") } };
  } catch (e) {
    console.error("[kine] appel non réservé", e);
    return { ...back, errors: { form: t("failed") } };
  }
  const confirm = async () => {
    const event = await inviteWithGoogle(callId, slot, email, phone);
    if (event) return { invited: true, mailed: false, link: event.link };
    const link = videoRoom(process.env.KINE_CALL_URL);
    return { invited: false, mailed: await sendConfirmation(slot, email, phone, link), link };
  };
  const [confirmation] = await Promise.all([
    confirm(),
    alertDiscord(
      `📞 **Appel réservé : ${callDate(slot, "fr")} à ${callTime(slot, "fr")}** (venu de : ${source}). Numéro dans /admin, « Appels réservés ».`,
    ),
    trackServer("kine_appel_reserve", { source }),
  ]);
  return { booked: { slot, email, phone: typed, ...confirmation } };
}
