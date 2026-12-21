"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { Check, ChevronLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { bookCall, type BookingState } from "@/app/kine/actions";

// Réservation du premier appel (/kine) : un jour et une heure, puis les
// coordonnées. Les libellés de dates viennent du serveur (lib/kineCalls.ts).

export type CallDay = {
  day: string;
  weekday: string;
  /** « 22 déc. » */
  date: string;
  /** « mardi 22 décembre » */
  long: string;
  slots: { iso: string; time: string }[];
};

const TITLE = "font-display text-lg font-semibold leading-snug text-ink";
const FIELD =
  "mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-base text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft";
const LINK_BUTTON = "rounded-full border border-slate-300 bg-white px-4 py-2 text-slate-800 transition hover:border-blue-600 hover:text-blue-700";
const FOCUS = "ring-brand focus-visible:ring-2 focus-visible:ring-offset-2 outline-none";

export default function CallBooking({ days, source, video }: { days: CallDay[]; source: string; video: boolean }) {
  const t = useTranslations("home.kineCall.form");
  const [state, action, pending] = useActionState<BookingState, FormData>(bookCall, {});
  const [dayKey, setDayKey] = useState(days[0]?.day);
  const [picked, setPicked] = useState<string | null>(null);

  const open = days
    .map((d) => ({ ...d, slots: d.slots.filter((s) => !state.lost?.includes(s.iso)) }))
    .filter((d) => d.slots.length > 0);
  const day = open.find((d) => d.day === dayKey) ?? open[0];
  const labelOf = (iso: string) => {
    const d = days.find((x) => x.slots.some((s) => s.iso === iso));
    return { date: d?.long ?? "", time: d?.slots.find((s) => s.iso === iso)?.time ?? "" };
  };

  if (state.booked) {
    const { slot, email, phone, invited, mailed, link } = state.booked;
    const start = slot.replace(/[-:]|\.\d{3}/g, "");
    const end = new Date(Date.parse(slot) + 600_000).toISOString().replace(/[-:]|\.\d{3}/g, "");
    const google = `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: t("eventTitle"), dates: `${start}/${end}`, ...(link ? { location: link } : {}) })}`;
    return (
      <div role="status">
        <h2 className={`${TITLE} flex gap-2.5`}>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ok-soft text-ok">
            <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden />
          </span>
          {t("bookedTitle", labelOf(slot))}
        </h2>
        <p className="mt-2 leading-relaxed text-slate-600">{t(invited ? "bookedInvite" : link ? (mailed ? "bookedVideo" : "bookedVideoLink") : mailed ? "bookedPhoneMailed" : "bookedPhone", { phone, email })}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm font-medium">
          {link && (invited || !mailed) && (
            <a href={link} target="_blank" rel="noopener noreferrer" className={LINK_BUTTON}>
              {t("videoLink")}
            </a>
          )}
          {/* L'invitation Google se range déjà toute seule dans l'agenda. */}
          {!invited && (
            <>
              <a href={google} target="_blank" rel="noopener noreferrer" className={LINK_BUTTON}>
                {t("calendarGoogle")}
              </a>
              <a href={`/kine/agenda?slot=${encodeURIComponent(slot)}`} className={LINK_BUTTON}>
                {t("calendarFile")}
              </a>
            </>
          )}
        </div>
        <p className="mt-4 text-sm text-muted">
          {t.rich("bookedChange", {
            email,
            mail: (c) => (
              <a href="mailto:contact@easyphysio.fr" className="font-medium text-brand hover:underline">
                {c}
              </a>
            ),
          })}
        </p>
      </div>
    );
  }

  const error = state.errors?.form && (
    <p role="alert" className="mt-3 text-sm font-medium text-danger">
      {state.errors.form}
    </p>
  );

  // ── 1. Le jour et l'heure ──
  if (!picked || state.lost?.includes(picked)) {
    return (
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 className={TITLE}>{t("pickTitle")}</h2>
          <p className="text-sm text-muted">{t(video ? "zoneVideo" : "zone")}</p>
        </div>
        {error}
        {day ? (
          <>
            <div role="group" aria-label={t("dayAria")} className="mt-3 flex overflow-hidden rounded-xl border border-line">
              {open.map((d) => (
                <button
                  key={d.day}
                  type="button"
                  aria-pressed={d.day === day.day}
                  aria-label={d.long}
                  onClick={() => setDayKey(d.day)}
                  className={`min-w-0 flex-1 border-line py-2.5 text-center not-first:border-l ${FOCUS} focus-visible:ring-inset focus-visible:ring-offset-0 ${d.day === day.day ? "bg-brand text-white" : "text-ink hover:bg-brand-soft"}`}
                >
                  <span className={`block text-[13px] leading-tight ${d.day === day.day ? "" : "text-muted"}`}>{d.weekday}</span>
                  <span className="mt-0.5 block text-[15px] font-semibold leading-snug max-sm:text-sm">{d.date}</span>
                </button>
              ))}
            </div>
            <div role="group" aria-label={t("timeAria", { date: day.long })} className="mt-3 grid grid-cols-8 content-start gap-2 max-sm:min-h-[5.75rem] max-sm:grid-cols-4 max-sm:gap-1.5">
              {day.slots.map((s) => (
                <button
                  key={s.iso}
                  type="button"
                  onClick={() => setPicked(s.iso)}
                  className={`rounded-lg bg-brand-soft py-2.5 text-sm font-semibold tabular-nums whitespace-nowrap text-brand transition-colors hover:bg-brand hover:text-white ${FOCUS}`}
                >
                  {s.time}
                </button>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-3 leading-relaxed">{t("noSlots")}</p>
        )}
      </div>
    );
  }

  // ── 2. Les coordonnées ──
  const { date, time } = labelOf(picked);
  return (
    <form action={action} noValidate>
      <button type="button" onClick={() => setPicked(null)} className={`-ml-1 inline-flex items-center gap-1 rounded py-1 text-sm font-medium text-brand hover:underline ${FOCUS}`}>
        <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden />
        {t("change")}
      </button>
      <h2 className={`${TITLE} mt-1`}>{t("detailsTitle", { date, time })}</h2>
      <input type="hidden" name="slot" value={picked} />
      <input type="hidden" name="source" value={source} />
      <div aria-hidden className="absolute -left-[9999px]">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {(["phone", "email"] as const).map((name) => (
        <div key={name}>
          <label className="block text-sm font-medium text-ink">
            {t(name === "phone" && video ? "phoneBackup" : name)}
            <input
              name={name}
              type={name === "phone" ? "tel" : "email"}
              autoComplete={name === "phone" ? "tel" : "email"}
              autoFocus={name === "phone"}
              defaultValue={state[name]}
              placeholder={t(`${name}Placeholder`)}
              aria-invalid={state.errors?.[name] ? true : undefined}
              aria-describedby={state.errors?.[name] ? `call-${name}` : undefined}
              className={FIELD}
            />
          </label>
          {state.errors?.[name] && (
            <p id={`call-${name}`} role="alert" className="mt-1.5 text-sm font-medium text-danger">
              {state.errors[name]}
            </p>
          )}
        </div>
      ))}
      </div>
      {error}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <button
          type="submit"
          disabled={pending}
          className={`rounded-full bg-brand px-6 py-3 font-medium text-white transition hover:bg-brand-dark active:scale-95 disabled:opacity-60 max-sm:w-full ${FOCUS}`}
        >
          {pending ? t("sending") : t("submit")}
        </button>
        <p className="text-[13px] text-muted">
          {t.rich("privacy", {
            link: (c) => (
              <Link href="/confidentialite" className="underline underline-offset-2">
                {c}
              </Link>
            ),
          })}
        </p>
      </div>
    </form>
  );
}
