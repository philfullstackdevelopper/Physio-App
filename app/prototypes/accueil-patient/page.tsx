// Prototype surface — l'Accueil patient avec des données FICTIVES, pour juger
// l'affichage sur téléphone sans se connecter (Philippe, 2026-10-06). Rend le
// vrai composant PatientHomeView et la vraie barre PatientNav dans la même
// coquille que app/patient/layout.tsx : tout changement d'affichage s'y voit
// tel quel. Aucune donnée réelle, aucune requête. Pas lié depuis l'appli.

import { getLocale, getTranslations } from "next-intl/server";
import { intlTag } from "@/lib/i18n/translator";
import type { Locale } from "@/i18n/locales";
import PatientNav from "@/components/PatientNav";
import PatientAppOpening from "@/components/PatientAppOpening";
import PatientHomeView from "@/components/PatientHomeView";
import type { SessionDetail } from "@/components/WeekProgramme";
import { buildWeeks, currentWeekNumber, localDateKey } from "@/lib/patient/weeks";

export async function generateMetadata() {
  const t = await getTranslations("demo.meta");
  return { title: t("previewHome"), robots: { index: false } };
}
// Recalculée à chaque visite : les semaines fictives suivent la vraie date du jour.
export const dynamic = "force-dynamic";

export default async function AccueilPatientPrototype() {
  const t = await getTranslations("demo.samples");
  const locale = (await getLocale()) as Locale;
  const now = new Date();
  const created = new Date(now);
  created.setDate(created.getDate() - 24);
  const weeks = buildWeeks(created.toISOString(), now, locale);

  // Séances fictives : les 3 séances prévues (lundi, mercredi, vendredi) chaque
  // semaine passée, une seule cette semaine — comme le « 1/3 » de la carte.
  const week = currentWeekNumber(weeks, now);
  const sessionDays = weeks
    .filter((w) => w.weekNumber < week)
    .flatMap((w) => [0, 2, 4].map((offset) => {
      const d = new Date(w.startISO);
      d.setDate(d.getDate() + offset);
      return d;
    }));
  sessionDays.push(new Date(weeks[week - 1].startISO));
  const dayDetails: Record<string, SessionDetail[]> = {};
  for (const d of sessionDays) {
    dayDetails[localDateKey(d)] = [
      {
        logId: `demo-${localDateKey(d)}`,
        workoutName: t("kneeL2"),
        time: "18:15",
        durationMinutes: 20,
        painScore: 3,
        difficulty: 2,
        notes: null,
      },
    ];
  }

  const today = new Intl.DateTimeFormat(intlTag(locale), { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Paris" }).format(now);

  return (
    <div className="flex min-h-screen flex-col bg-app-bg text-ink max-sm:bg-phone-bg sm:flex-row">
      <PatientAppOpening />
      <PatientNav patientName="Léa Martin" unreadCount={1} pathnameOverride="/patient" />
      <div className="relative min-w-0 flex-1 pb-20 max-sm:pb-[calc(5rem+env(safe-area-inset-bottom))] sm:pb-0">
        <PatientHomeView
          firstName="Léa"
          today={today}
          week={week}
          programmeCard={{
            title: t("kneeL2"),
            subtitle: t("homeSubtitle"),
            cta: t("homeCta"),
            // Comme l'accueil réel (2026-11-16) : le bouton lance la séance.
            href: "/patient/demo-seance/seance",
            done: false,
          }}
          weekCount={1}
          target={3}
          weekProgress={1 / 3}
          decision={{ concerning: false, held: false }}
          weeks={weeks}
          dayDetails={dayDetails}
          weekTargets={Object.fromEntries(weeks.map((w) => [w.startDateKey, 3]))}
          currentWeekNumber={week}
          pending={false}
        />
      </div>
    </div>
  );
}
