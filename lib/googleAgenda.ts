import "server-only";
import { getPool } from "@/lib/db/pool";
import { siteConfig } from "@/lib/site";
import { CALL_MINUTES, busyRanges, videoRoom, type Range } from "@/lib/kineCalls";

// Google Agenda de Philippe, relié depuis /admin (2026-12-21). Chaque appel
// réservé sur /kine y crée un rendez-vous avec son propre lien Google Meet, et
// Google envoie l'invitation au kiné. Les heures où l'agenda est occupé ne sont
// pas proposées. Identifiants : GOOGLE_AGENDA_CLIENT_ID et
// GOOGLE_AGENDA_CLIENT_SECRET (Scalingo). L'accès donné par Philippe est rangé
// en base (internal.google_agenda, migration 0104), jamais envoyé au navigateur.

const SCOPE = "https://www.googleapis.com/auth/calendar.events";
const EVENTS = "https://www.googleapis.com/calendar/v3/calendars/primary/events";
const TOKEN = "https://oauth2.googleapis.com/token";
const BUSY_TTL_MS = 60_000;
export const REDIRECT_URI = `${siteConfig.url}/admin/google/retour`;

function client(): { id: string; secret: string } | null {
  const id = process.env.GOOGLE_AGENDA_CLIENT_ID?.trim();
  const secret = process.env.GOOGLE_AGENDA_CLIENT_SECRET?.trim();
  return id && secret ? { id, secret } : null;
}

/** Page de Google où Philippe donne son accord ; null si les identifiants manquent. */
export function consentUrl(state: string): string | null {
  const c = client();
  if (!c) return null;
  return `https://accounts.google.com/o/oauth2/v2/auth?${new URLSearchParams({
    client_id: c.id,
    redirect_uri: REDIRECT_URI,
    response_type: "code",
    scope: SCOPE,
    access_type: "offline",
    prompt: "consent",
    state,
  })}`;
}

async function askToken(params: Record<string, string>, ms: number) {
  const c = client();
  if (!c) throw new Error("identifiants Google absents");
  const res = await fetch(TOKEN, {
    method: "POST",
    body: new URLSearchParams({ client_id: c.id, client_secret: c.secret, ...params }),
    cache: "no-store",
    signal: AbortSignal.timeout(ms),
  });
  const body = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  // Seulement le code d'erreur : jamais le contenu, qui peut contenir un accès.
  if (!res.ok) throw new Error(`Google (accès) : ${res.status} ${String(body.error ?? "")}`);
  return body as { access_token: string; expires_in: number; refresh_token?: string; scope?: string };
}

let access: { token: string; until: number } | null = null;
let busy: { ranges: Range[]; until: number } | null = null;

async function saveGrant(refreshToken: string | null): Promise<void> {
  await getPool().query("select internal.google_agenda_set($1)", [refreshToken]);
  access = busy = null;
}

async function grant(): Promise<string | null> {
  if (!client()) return null;
  const { rows } = await getPool().query<{ t: string | null }>("select internal.google_agenda_get() as t");
  return rows[0]?.t ?? null;
}

/** Retour de Google : garde l'accès. Faux si la case de l'agenda n'a pas été cochée. */
export async function finishConnection(code: string): Promise<boolean> {
  const r = await askToken({ grant_type: "authorization_code", code, redirect_uri: REDIRECT_URI }, 10_000);
  if (!r.refresh_token || !r.scope?.split(" ").includes(SCOPE)) return false;
  await saveGrant(r.refresh_token);
  return true;
}

export async function disconnect(): Promise<void> {
  const token = await grant();
  await saveGrant(null);
  if (!token) return;
  await fetch("https://oauth2.googleapis.com/revoke", {
    method: "POST",
    body: new URLSearchParams({ token }),
    signal: AbortSignal.timeout(5_000),
  }).catch(() => {});
}

export async function agendaConnected(): Promise<boolean> {
  try {
    return (await grant()) !== null;
  } catch (e) {
    console.error("[agenda] état inconnu", e);
    return false;
  }
}

/** Pour /admin : « missing » = identifiants absents, « broken » = Google refuse l'accès. */
export async function agendaState(): Promise<"missing" | "off" | "on" | "broken"> {
  if (!client()) return "missing";
  if (!(await agendaConnected())) return "off";
  try {
    await agendaBusy(true);
    return "on";
  } catch (e) {
    console.error("[agenda] accès refusé", e);
    return "broken";
  }
}

async function call(url: string, init: RequestInit, ms: number): Promise<Response> {
  if (!access || access.until < Date.now()) {
    const refresh = await grant();
    if (!refresh) throw new Error("agenda non relié");
    const r = await askToken({ grant_type: "refresh_token", refresh_token: refresh }, ms);
    access = { token: r.access_token, until: Date.now() + (r.expires_in - 120) * 1000 };
  }
  const res = await fetch(url, {
    ...init,
    headers: { authorization: `Bearer ${access.token}`, "content-type": "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(ms),
  });
  if (res.status === 401) access = null;
  return res;
}

/** Heures occupées des 45 prochains jours : seulement des débuts et des fins, aucun titre. */
export async function agendaBusy(fresh = false): Promise<Range[]> {
  if (!fresh && busy && busy.until > Date.now()) return busy.ranges;
  if (!(await grant())) return [];
  const now = Date.now();
  const items: unknown[] = [];
  let pageToken = "";
  do {
    const q = new URLSearchParams({
      timeMin: new Date(now).toISOString(),
      timeMax: new Date(now + 45 * 86_400_000).toISOString(),
      singleEvents: "true",
      maxResults: "2500",
      fields: "nextPageToken,items(start,end,status,transparency,attendees(self,responseStatus))",
      ...(pageToken ? { pageToken } : {}),
    });
    const res = await call(`${EVENTS}?${q}`, {}, 4_000);
    if (!res.ok) throw new Error(`Google (lecture) : ${res.status}`);
    const body = (await res.json()) as { items?: unknown[]; nextPageToken?: string };
    items.push(...(body.items ?? []));
    pageToken = body.nextPageToken ?? "";
  } while (pageToken);
  busy = { ranges: busyRanges(items), until: now + BUSY_TTL_MS };
  return busy.ranges;
}

// L'identifiant du rendez-vous est celui de l'appel : pas de doublon possible,
// et /admin sait lequel annuler.
const eventId = (callId: string) => callId.replaceAll("-", "");

/** Crée le rendez-vous et son lien Meet ; Google envoie l'invitation au kiné. */
export async function createCallEvent(p: {
  callId: string;
  slot: string;
  email: string;
  title: string;
  description: string;
}): Promise<{ link: string | null }> {
  const start = Date.parse(p.slot);
  const at = (ms: number) => ({ dateTime: new Date(ms).toISOString(), timeZone: "Europe/Paris" });
  const res = await call(
    `${EVENTS}?conferenceDataVersion=1&sendUpdates=all`,
    {
      method: "POST",
      body: JSON.stringify({
        id: eventId(p.callId),
        summary: p.title,
        description: p.description,
        start: at(start),
        end: at(start + CALL_MINUTES * 60_000),
        attendees: [{ email: p.email }],
        guestsCanInviteOthers: false,
        conferenceData: { createRequest: { requestId: p.callId, conferenceSolutionKey: { type: "hangoutsMeet" } } },
      }),
    },
    8_000,
  );
  if (!res.ok) throw new Error(`Google (rendez-vous) : ${res.status}`);
  busy = null;
  const event = (await res.json()) as { hangoutLink?: string };
  return { link: videoRoom(event.hangoutLink) };
}

/** Annule le rendez-vous ; Google prévient le kiné. Déjà supprimé ou jamais créé : rien à faire. */
export async function cancelCallEvent(callId: string): Promise<void> {
  const res = await call(`${EVENTS}/${eventId(callId)}?sendUpdates=all`, { method: "DELETE" }, 8_000);
  if (!res.ok && res.status !== 404 && res.status !== 410) throw new Error(`Google (annulation) : ${res.status}`);
  busy = null;
}
