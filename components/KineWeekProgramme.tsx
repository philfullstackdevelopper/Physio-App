"use client";

// =============================================================================
// KineWeekProgramme — la frise chronologique de la fiche patient, côté kiné.
//
// Philippe (audit du 2026-09-09) : « Supprimer le calendrier actuel, il faut
// la frise, comme sur l'interface client. Quand le kiné appuie sur son client,
// il doit avoir la frise pour facilement associer à chaque semaine un
// workout. » Même langage visuel que components/WeekProgramme.tsx (patient) —
// les segments-flèches viennent du module partagé WeekStrip.tsx — avec trois
// différences propres au kiné :
//   1. chaque semaine affiche la séance EFFECTIVE cette semaine-là (résolue
//      avec resolveAssignmentForWeek : une séance assignée à partir d'une
//      semaine reste valable jusqu'à l'assignation suivante) ;
//   2. une semaine où le patient a signalé une douleur élevée passe en rouge
//      sur la frise — ça remplace l'ancien graphique « Historique douleur » ;
//   3. dans la vue d'une semaine, le bouton « Ajuster / Choisir une séance »
//      (AdjustWorkoutModal) assigne À PARTIR DE cette semaine-là.
// Tout (logs, ressentis, assignations) est chargé une fois par la page et
// passé en props : changer de semaine ici ne refait aucune requête.
// =============================================================================

import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { AlertTriangle, ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, Circle, X } from "lucide-react";
import { daysOfWeek, localDateKey, type WeekInfo } from "@/lib/patient/weeks";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/locales";
import { resolveAssignmentForWeek } from "@/lib/exercise/activeRecommendation";
import { gradeDay, type DayGrade } from "@/lib/exercise/dayGrade";
import { PAIN_HOLD } from "@/lib/exercise/stageProgress";
import { type BodyPart } from "@/lib/exercise/category";
import { SegmentRow, runViewTransition as runSharedViewTransition, type SegmentItem, type SegmentTone, type VTStyle } from "@/components/WeekStrip";
import type { Recommendation } from "@/lib/exercise/variants";
import AdjustWorkoutModal, { type AddableExercise, type AddableWorkout, type ModalExercise } from "@/components/AdjustWorkoutModal";
import SubmitButton from "@/components/SubmitButton";
import ExerciseIllustration from "@/components/ExerciseIllustration";
import { nextSeance, PHASE_NUMBER, phasePass, isStage } from "@/lib/exercise/phasePlan";
import { type SessionDetail } from "@/components/WeekProgramme";
import { ADJUST_CURRENT_WEEK_EVENT } from "@/lib/dashboard/adjustEvent";
import { PHONE_FORMAT_QUERY, isPhoneFormat } from "@/lib/phoneFormat";
import { weekStatus } from "@/lib/patient/weekStatus";

// Format téléphone ou ordinateur (lib/phoneFormat.ts), suivi en direct.
function subscribePhoneFormat(onChange: () => void) {
  const mq = window.matchMedia(PHONE_FORMAT_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
// « Rendu par le navigateur ? » ne change jamais : rien à écouter.
const noSubscribe = () => () => {};

export interface KineAssignment {
  /** patient_recommended_workouts.id */
  id: string;
  workoutId: string;
  /** Lundi ("YYYY-MM-DD") à partir duquel cette séance s'applique. */
  weekStartDate: string;
  /** Nombre de semaines (null = jusqu'à la prochaine séance) — migration 0059. */
  weekCount: number | null;
}

export interface KineWorkoutSummary {
  id: string;
  name: string;
  exercises: ModalExercise[];
  /** Nombre de fois prévu par semaine (coche de la frise). */
  timesPerWeek?: number | null;
  /** Pour « plus facile / plus difficile » (lib/exercise/levelStep.ts). */
  conditionId?: string | null;
  stage?: string | null;
  /** Copie personnelle de ce patient (« Ajuster la séance »). */
  isPatientCopy?: boolean;
}

/** Seuil de douleur à partir duquel une semaine passe en rouge sur la frise.
 *  Même valeur que la stat « Douleur » en haut de la fiche (≥ 6) et que le
 *  palier PAIN_HOLD du frein clinique — une seule règle partout. */
const WEEK_PAIN_ALERT = PAIN_HOLD;

const GRADE_TONE: Record<DayGrade, SegmentTone> = {
  red: "danger",
  yellow: "warn",
  green: "active",
  grey: "default",
};

export default function KineWeekProgramme({
  weeks,
  currentWeekNumber,
  dayDetails,
  assignments,
  workoutsById,
  patientId,
  patientFirstName,
  patientEquipment = null,
  addableExercises,
  bodyParts,
  addableWorkouts,
  adjustAction,
  assignAction,
  removeAction,
  recommendations,
  patientConditionId = null,
  patientStage = null,
  recentIds,
  saveAsMineAction,
}: {
  saveAsMineAction?: (formData: FormData) => void;
  patientConditionId?: string | null;
  patientStage?: string | null;
  recentIds?: string[];
  /** « Changements recommandés » de la fenêtre « Ajuster la séance ». */
  recommendations?: { forWorkoutId: string; items: Recommendation[] } | null;
  weeks: WeekInfo[];
  currentWeekNumber: number;
  /** Séances réalisées, par jour (localDateKey) — avec douleur/difficulté/notes. */
  dayDetails: Record<string, SessionDetail[]>;
  assignments: KineAssignment[];
  workoutsById: Record<string, KineWorkoutSummary>;
  patientId: string;
  patientFirstName: string;
  /** Matériel déclaré par le patient ; null = inconnu. */
  patientEquipment?: string[] | null;
  addableExercises: AddableExercise[];
  bodyParts: BodyPart[];
  addableWorkouts: AddableWorkout[];
  adjustAction: (formData: FormData) => Promise<void>;
  assignAction: (formData: FormData) => void;
  removeAction: (formData: FormData) => void;
}) {
  const t = useTranslations("dashboard.weekProgramme");
  const tPass = useTranslations("exercise.phasePass");
  const tAdjust = useTranslations("exercise.adjust");
  const locale = useLocale() as Locale;
  const loggedDateKeys = useMemo(
    () => new Set(Object.keys(dayDetails).filter((k) => dayDetails[k].length > 0)),
    [dayDetails],
  );
  const todayKey = localDateKey(new Date());

  // Pour chaque semaine : la séance effective + la couleur du pire jour.
  const weekMeta = useMemo(
    () =>
      weeks.map((week) => {
        const assignment = resolveAssignmentForWeek(assignments, week.startDateKey);
        const workout = assignment ? (workoutsById[assignment.workoutId] ?? null) : null;
        const days = daysOfWeek(week, loggedDateKeys, locale);
        const painAlert = days.some((d) =>
          (dayDetails[localDateKey(d.date)] ?? []).some((s) => s.painScore != null && s.painScore >= WEEK_PAIN_ALERT),
        );
        // Verte et cochée seulement quand toutes les séances prévues sont faites,
        // comme chez le patient (lib/patient/weekStatus.ts, 2026-12-29).
        const done = days.reduce((n, d) => n + (dayDetails[localDateKey(d.date)]?.length ?? 0), 0);
        const target = workout?.timesPerWeek || undefined;
        const status = weekStatus(done, target);
        return { week, assignment, workout, painAlert, done, target, status };
      }),
    [weeks, assignments, workoutsById, loggedDateKeys, dayDetails, locale],
  );

  // « Ajuster la séance » de l'en-tête de la fiche (2026-11-08) : la même
  // fenêtre que « Ajuster » dans la vue semaine, pour la semaine en cours,
  // sans bouton à elle — ouverte par ADJUST_CURRENT_WEEK_EVENT. Rendue dans
  // les deux vues (frise et semaine) : rien ne bouge à l'écran.
  const currentMeta = weekMeta.find((m) => m.week.weekNumber === currentWeekNumber) ?? weekMeta[weekMeta.length - 1];
  const currentWeekModal = currentMeta ? (
    <AdjustWorkoutModal
      key={`header-${currentMeta.week.startDateKey}`}
      hideTrigger
      openOnEvent={ADJUST_CURRENT_WEEK_EVENT}
      patientId={patientId}
      patientFirstName={patientFirstName}
      patientEquipment={patientEquipment}
      workout={currentMeta.workout}
      recId={currentMeta.assignment?.id ?? null}
      addableExercises={addableExercises}
      bodyParts={bodyParts}
      addableWorkouts={addableWorkouts.filter((w) => w.id !== currentMeta.workout?.id)}
      adjustAction={adjustAction}
      assignAction={assignAction}
      removeAction={removeAction}
      recommendations={recommendations}
      weekStartDate={currentMeta.week.startDateKey}
      weekLabel={`${currentMeta.week.label} · ${currentMeta.week.rangeLabel}`}
      patientConditionId={patientConditionId}
      patientStage={patientStage}
      recentIds={recentIds}
      saveAsMineAction={saveAsMineAction}
    />
  ) : null;

  // ---- Navigation frise → semaine → jour (même mécanique que côté patient) --
  const [view, setView] = useState<"strip" | "week">("strip");
  const [selectedWeekNumber, setSelectedWeekNumber] = useState(currentWeekNumber);
  const [selectedDayKey, setSelectedDayKey] = useState<string | null>(null);

  const scrollerRef = useRef<HTMLDivElement>(null);
  // Téléphone (même principe que WeekProgramme côté patient) : une semaine
  // par écran, carte aussi haute que la place restante jusqu'à la barre
  // d'onglets — la boîte autour est en flex-1, on la mesure.
  // Lu directement dans le navigateur (et non après un premier affichage,
  // comme useIsPhone) : la frise a la bonne forme dès le premier rendu.
  const isPhone = useSyncExternalStore(subscribePhoneFormat, isPhoneFormat, () => false);
  const stripBoxRef = useRef<HTMLDivElement>(null);
  const [phoneCardHeight, setPhoneCardHeight] = useState(248);
  // (Philippe, 2026-10-12 : « la frise ne doit bouger QUE à gauche ou à
  // droite ».) À l'ouverture d'une fiche, la frise s'affichait d'abord à la
  // mauvaise hauteur puis grandissait et se recentrait sous les yeux. Mesure
  // et centrage se font maintenant AVANT l'affichage (useLayoutEffect), et la
  // frise reste invisible le temps d'un rendu, jusqu'à ce que tout soit en place.
  // « ready » : faux dans la page envoyée par le serveur (qui ne connaît pas
  // l'écran), vrai dès que le navigateur a repris la main.
  const ready = useSyncExternalStore(noSubscribe, () => true, () => false);
  useLayoutEffect(() => {
    const box = stripBoxRef.current;
    if (!box || !isPhone) return;
    // SegmentRow perView ajoute pt-10 pb-2 (48 px) autour des cartes.
    const update = () => setPhoneCardHeight(Math.max(200, Math.min(460, box.clientHeight - 48)));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(box);
    return () => ro.disconnect();
  }, [isPhone, view]);
  const currentCardRef = useRef<HTMLButtonElement>(null);
  // Recentrer sur la semaine en cours à l'ouverture de la frise, et une seule
  // fois de plus quand la hauteur des cartes est mesurée sur téléphone — pas
  // à chaque redimensionnement (la barre d'adresse du téléphone qui se
  // replie ramenait la frise sur la semaine en cours en pleine navigation).
  const centeredFor = useRef<string | null>(null);
  // Retour de la vue « semaine » : la frise se rouvre SUR la semaine qu'on
  // vient de consulter, sans animation — avant, elle repartait en glissant
  // vers la semaine en cours pendant la transition, d'où l'accroc au retour.
  const returning = useRef(false);
  useLayoutEffect(() => {
    if (view !== "strip") {
      centeredFor.current = null;
      returning.current = true;
      return;
    }
    const key = `${isPhone}|${isPhone && phoneCardHeight !== 248 ? "mesurée" : "initiale"}`;
    if (centeredFor.current === key) return;
    centeredFor.current = key;
    const scroller = scrollerRef.current;
    const back = returning.current;
    const backIndex = weeks.findIndex((w) => w.weekNumber === selectedWeekNumber);
    const el = back && backIndex >= 0 ? (scroller?.children[backIndex] as HTMLElement | undefined) : currentCardRef.current;
    if (!el || !scroller) return;
    // El.scrollIntoView() ne fonctionne pas ici : les cartes de la frise se
    // chevauchent volontairement (marge négative + clip-path pour l'effet
    // flèche dans WeekStrip.tsx), ce qui fausse le calcul de position du
    // navigateur — il ne scrolle jamais (Philippe, 2026-09-09 : « la semaine
    // en cours ne s'affiche pas toute seule »). getBoundingClientRect() n'est
    // pas affecté par ce chevauchement, donc on calcule le scroll nous-mêmes.
    const elRect = el.getBoundingClientRect();
    const scrollerRect = scroller.getBoundingClientRect();
    const elOffsetInScroller = elRect.left - scrollerRect.left + scroller.scrollLeft;
    const target = elOffsetInScroller - scroller.clientWidth / 2 + elRect.width / 2;
    // Téléphone : « instant » — la frise a scroll-smooth, et une animation
    // encore en cours quand la hauteur des cartes change laissait la semaine
    // en cours hors champ (même correctif que WeekProgramme). Ordinateur inchangé.
    scroller.scrollTo({ left: Math.max(0, target), behavior: "instant" });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- recentrage voulu seulement à l'ouverture de la frise
  }, [view, isPhone, phoneCardHeight]);

  useEffect(() => {
    if (!selectedDayKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDayKey(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedDayKey]);

  const runViewTransition = (update: () => void) => runSharedViewTransition(update, flushSync);
  const openWeek = (n: number) => {
    if (n < 1 || n > weeks.length) return;
    runViewTransition(() => {
      setSelectedWeekNumber(n);
      setSelectedDayKey(null);
      setView("week");
    });
  };
  const closeWeek = () => runViewTransition(() => setView("strip"));
  const goToWeek = (n: number) => {
    if (n < 1 || n > weeks.length) return;
    setSelectedWeekNumber(n);
    setSelectedDayKey(null);
  };
  // Une semaine par clic : largeur d'une carte moins le chevauchement (16 px).
  const scrollStrip = (dir: 1 | -1) => {
    const scroller = scrollerRef.current;
    const card = scroller?.firstElementChild as HTMLElement | null;
    scroller?.scrollBy({ left: dir * ((card?.offsetWidth ?? 276) - 16), behavior: "smooth" });
  };

  // ---- Vue 1 : la frise des semaines -----------------------------------------
  if (view === "strip") {
    const weekItems: SegmentItem[] = weekMeta.map(({ week, workout, painAlert, done, target, status }) => {
      const weekDone = status === "done";
      const partialLabel = status === "partial" ? t("sessionsPartial", { done, target: target ?? 1 }) : null;
      const isCurrent = week.weekNumber === currentWeekNumber;
      // Le rouge (douleur) prime sur tout : c'est l'info que le kiné doit voir
      // en premier. Sinon même logique que côté patient.
      const tone: SegmentTone = painAlert ? "danger" : weekDone ? "active" : isCurrent ? "current" : "default";
      const workoutLabel = workout ? workout.name : t("noSession");
      return {
        key: String(week.weekNumber),
        tone,
        badge: isCurrent ? t("thisWeek") : undefined,
        viewTransitionName: `kine-week-${week.weekNumber}`,
        buttonRef: isCurrent ? currentCardRef : undefined,
        guide: isCurrent ? "week" : undefined,
        onClick: () => openWeek(week.weekNumber),
        ariaLabel: `${t("weekAria", { n: week.weekNumber, range: week.rangeLabel, workout: workoutLabel })}${painAlert ? t("ariaPain") : ""}${
          weekDone ? t("ariaDone") : partialLabel ? `, ${partialLabel}` : ""
        }${isCurrent ? t("ariaCurrentWeek") : ""}`,
        content: (
          // Haut de la carte = semaine + dates (compact) ; bas de la carte
          // réservé aux illustrations (Philippe, 2026-09-09, 3e retour :
          // « réserve le bas pour les illustrations + le nom des exos, comme
          // ça les exos peuvent figurer un peu plus gros, et avoir leurs
          // noms qui vont avec »). justify-between étire ce bloc sur toute
          // la hauteur de la carte (h-full) pour séparer les deux zones.
          <div className="flex h-full w-full flex-col items-center justify-between gap-1">
            <div className="flex flex-col items-center">
              {/* « Semaine N » plutôt qu'un numéro seul, dates entre
                  parenthèses (Philippe, 2026-10-01). */}
              <span className="flex items-center gap-1.5 text-xl font-semibold">
                {t("weekN", { n: week.weekNumber })}
                {painAlert ? (
                  <AlertTriangle className="h-5 w-5" strokeWidth={2} />
                ) : (
                  weekDone && <CheckCircle2 className="h-5 w-5" strokeWidth={2} />
                )}
              </span>
              <span className="text-xs font-medium opacity-90">
                ({week.rangeLabel}){partialLabel && ` · ${partialLabel}`}
              </span>
              {/* Téléphone : la carte est haute — le nom de la séance et les 7
                  jours en pastilles (même couleur que la vue semaine : rouge
                  douleur, jaune à surveiller, vert fait), comme côté patient. */}
              {workout && <span className="mt-3 line-clamp-1 px-2 text-sm font-semibold sm:hidden">{workout.name}</span>}
              <span className="mt-3 flex gap-1.5 sm:hidden" aria-hidden>
                {daysOfWeek(week, loggedDateKeys, locale).map((d) => {
                  const sessions = dayDetails[localDateKey(d.date)] ?? [];
                  const g = gradeDay(d.hasSession, sessions.map((s) => ({ painScore: s.painScore, difficulty: s.difficulty })));
                  const cls =
                    g === "red" ? "bg-danger text-white" : g === "yellow" ? "bg-warn text-white" : d.hasSession ? "bg-ok text-white" : "border border-current/25 bg-white/50";
                  return (
                    <span key={d.dayLabel} className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold ${cls}`}>
                      {d.dayLabel.charAt(0)}
                    </span>
                  );
                })}
              </span>
            </div>
            {workout && workout.exercises.length > 0 ? (
              <span className="flex w-full flex-wrap items-start justify-center gap-x-2 gap-y-2 px-1 pb-1 max-sm:gap-x-3 max-sm:gap-y-3">
                {workout.exercises.map((e) => (
                  <span
                    key={e.id}
                    title={e.swappedFrom ? tAdjust("swappedTitle", { name: patientFirstName, from: e.swappedFrom }) : undefined}
                    className="flex w-[3.75rem] flex-col items-center gap-1 max-sm:w-[5rem]"
                  >
                    <ExerciseIllustration name={e.name} animate={false} className="h-14 w-14 shrink-0 max-sm:h-[4.5rem] max-sm:w-[4.5rem]" />
                    <span className="line-clamp-2 text-center text-[11px] font-medium leading-tight max-sm:text-xs">{e.name}</span>
                    {e.swappedFrom && <span className="line-clamp-2 text-center text-[10px] leading-tight opacity-75">{tAdjust("swappedFrom", { from: e.swappedFrom })}</span>}
                  </span>
                ))}
              </span>
            ) : (
              <span className={`line-clamp-2 px-1 pb-1 text-xs leading-tight ${workout ? "font-semibold" : "italic opacity-75"}`}>
                {workoutLabel}
              </span>
            )}
          </div>
        ),
      };
    });

    return (
      <div className="flex w-full min-w-0 flex-col max-sm:min-h-0 max-sm:flex-1">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink max-sm:text-base" title={t("stripHint")}>
            {t("programme")}<span className="max-sm:hidden">{t("weekByWeek")}</span>
          </h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label={t("prevWeeks")}
              onClick={() => scrollStrip(-1)}
              className="rounded-full border border-line p-2 text-muted hover:bg-app-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} />
            </button>
            <button
              type="button"
              aria-label={t("nextWeeks")}
              onClick={() => scrollStrip(1)}
              className="rounded-full border border-line p-2 text-muted hover:bg-app-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Même espacement que la démo de la landing (Philippe, 2026-10-02) :
            3 semaines visibles qui se partagent la largeur, la semaine en
            cours au centre ; hauteur réduite pour que toute la frise tienne
            à l'écran en arrivant sur la fiche. */}
        <div ref={stripBoxRef} className={`max-sm:-mt-6 max-sm:min-h-0 max-sm:flex-1 sm:contents ${ready ? "" : "max-sm:invisible"}`}>
          {/* Téléphone (Philippe, 2026-10-10 : « plusieurs semaines à la fois,
              comme la frise du client ») : la semaine en cours au centre, la
              précédente et la suivante dépassent de chaque côté (1,5 carte
              par écran). Dès md : 3 semaines, inchangé. */}
          <SegmentRow
            items={weekItems}
            height={isPhone ? phoneCardHeight : 248}
            scrollable
            perView
            perViewClass="[--per:1.5] md:[--per:3]"
            snapCenter={isPhone}
            compact
            scrollerRef={scrollerRef}
            horizontalOnly
          />
        </div>
        {currentWeekModal}
      </div>
    );
  }

  // ---- Vue 2 : une semaine, jour par jour + assignation -----------------------
  const selectedMeta = weekMeta.find((m) => m.week.weekNumber === selectedWeekNumber) ?? weekMeta[weekMeta.length - 1];
  const selectedWeek = selectedMeta.week;
  const days = daysOfWeek(selectedWeek, loggedDateKeys, locale);
  const selectedDaySessions = selectedDayKey ? (dayDetails[selectedDayKey] ?? []) : [];

  const dayItems: SegmentItem[] = days.map((d) => {
    const key = localDateKey(d.date);
    const sessions = dayDetails[key] ?? [];
    const isToday = key === todayKey;
    // Pastille colorée = pire ressenti du jour (lib/exercise/dayGrade.ts),
    // exactement ce que l'ancien calendrier affichait.
    const grade = gradeDay(d.hasSession, sessions.map((s) => ({ painScore: s.painScore, difficulty: s.difficulty })));
    const tone: SegmentTone = grade === "grey" && isToday ? "current" : GRADE_TONE[grade];
    const statusLabel = grade === "red" ? t("statusPain") : grade === "yellow" ? t("statusWatch") : d.hasSession ? t("statusDone") : t("statusNotDone");
    return {
      key,
      tone,
      badge: isToday ? t("today") : undefined,
      disabled: sessions.length === 0,
      ringSelected: selectedDayKey === key,
      onClick: () => setSelectedDayKey(selectedDayKey === key ? null : key),
      ariaLabel: `${d.dayLabel} ${d.dateLabel}, ${statusLabel.toLowerCase()}${isToday ? t("ariaToday") : ""}`,
      content: (
        <>
          <span className="text-sm font-semibold">{d.dayLabel}</span>
          <span className="text-[11px] opacity-80">{d.dateLabel}</span>
          {grade === "red" || grade === "yellow" ? (
            <AlertTriangle className="h-4 w-4" strokeWidth={2} />
          ) : d.hasSession ? (
            <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
          ) : (
            <Circle className="h-4 w-4" strokeWidth={1.5} />
          )}
          <span className="text-[11px]">{statusLabel}</span>
        </>
      ),
    };
  });

  const closeDayDetail = () => setSelectedDayKey(null);
  const startedEarlier = selectedMeta.assignment && selectedMeta.assignment.weekStartDate < selectedWeek.startDateKey;
  const startedWeekNumber = startedEarlier
    ? weeks.find((w) => w.startDateKey === selectedMeta.assignment!.weekStartDate)?.weekNumber
    : undefined;
  // N° de la semaine où l'attribution commence (pour « semaines X à Y »).
  const assignmentStartWeek = startedWeekNumber ?? selectedWeek.weekNumber;

  // « Séance suivante » (Philippe, 2026-11-05, proposition 2) : la séance B
  // après la A, ou la 1re séance de la phase suivante, en un clic. Le critère
  // pour quitter la phase actuelle est rappelé quand on change de phase.
  const current = selectedMeta.workout;
  const next = current
    ? nextSeance({ id: current.id, name: current.name, conditionId: current.conditionId ?? null, stage: current.stage ?? null }, addableWorkouts)
    : null;
  const nextChangesPhase = !!next && !!current && next.stage !== current.stage;
  const nextLabel = next && isStage(next.stage) && nextChangesPhase ? t("nextPhase", { n: PHASE_NUMBER[next.stage] }) : t("nextSession");
  // Téléphone : libellé court mais explicite (Philippe, 2026-11-06 : une
  // flèche seule ne disait pas qu'on passe à la séance d'après).
  const nextShortLabel = next && isStage(next.stage) && nextChangesPhase ? t("nextPhaseShort", { n: PHASE_NUMBER[next.stage] }) : t("nextShort");
  const passCriterion = nextChangesPhase && isStage(current?.stage) ? phasePass(current.stage, tPass) : null;

  return (
    // data-week-open : sur téléphone, globals.css masque alors la barre
    // Douleur / Adhérence / Dernière de la fiche (data-hide-when-week-open) —
    // la semaine prend presque tout l'écran et les 7 jours respirent
    // (Philippe, 2026-10-12).
    <div data-week-open="" className="w-full max-sm:flex max-sm:min-h-0 max-sm:flex-1 max-sm:flex-col">
      <section
        style={{ viewTransitionName: `kine-week-${selectedWeek.weekNumber}` } as VTStyle}
        className="rounded-2xl border border-line bg-surface p-5 shadow-sm max-sm:relative max-sm:flex max-sm:min-h-0 max-sm:flex-1 max-sm:flex-col max-sm:border-0 max-sm:p-3 max-sm:shadow-soft"
      >
        {/* Téléphone : en-tête de la semaine sur UNE ligne — flèche retour
            ronde à gauche, « ‹ Semaine N › » puis les dates à droite — pour
            laisser la hauteur aux 7 jours (Philippe, 2026-10-12 : « on ne
            voit même pas les jours, ils sont tous comprimés »). */}
        <button
          type="button"
          onClick={closeWeek}
          aria-label={t("allWeeks")}
          className="flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink max-sm:absolute max-sm:left-3 max-sm:top-3 max-sm:h-9 max-sm:w-9 max-sm:justify-center max-sm:rounded-full max-sm:bg-app-bg max-sm:text-ink"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          <span className="max-sm:hidden">{t("allWeeks")}</span>
        </button>

        <div className="mt-3 flex flex-wrap items-start justify-between gap-4 max-sm:mt-0 max-sm:gap-2">
          <div className="max-sm:flex max-sm:h-9 max-sm:w-full max-sm:items-center max-sm:justify-between max-sm:gap-2 max-sm:pl-11">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={t("prevWeek")}
                onClick={() => goToWeek(selectedWeek.weekNumber - 1)}
                disabled={selectedWeek.weekNumber <= 1}
                className="rounded-full p-1 text-muted hover:bg-app-bg disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={2} />
              </button>
              <h2 className="text-lg font-semibold text-ink">{selectedWeek.label}</h2>
              <button
                type="button"
                aria-label={t("nextWeek")}
                onClick={() => goToWeek(selectedWeek.weekNumber + 1)}
                disabled={selectedWeek.weekNumber >= weeks.length}
                className="rounded-full p-1 text-muted hover:bg-app-bg disabled:opacity-30"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
            <p className="text-sm text-muted max-sm:truncate max-sm:text-xs">{selectedWeek.rangeLabel}</p>
          </div>

          {/* Séance effective cette semaine + le bouton pour la changer À
              PARTIR de cette semaine. « Ajuster » / « Retirer » agissent sur
              l'assignation effective, même si elle a commencé plus tôt —
              retirer cette ligne fait revenir la précédente (voulu). */}
          {/* Téléphone (2026-11-06) : avec « Séance suivante », le nom de la
              séance passe sur sa propre ligne et les boutons dessous, sinon il
              était tronqué à quelques lettres. */}
          <div className={`flex flex-wrap items-center gap-3 max-sm:w-full max-sm:justify-between max-sm:rounded-xl max-sm:bg-app-bg max-sm:px-3 max-sm:py-2 ${next ? "max-sm:gap-y-2" : "max-sm:flex-nowrap"}`}>
            <div className={`text-right max-sm:min-w-0 max-sm:text-left ${next ? "max-sm:basis-full" : ""}`}>
              <p className="text-xs font-medium text-muted">{t("sessionThisWeek")}</p>
              <p className={`text-sm max-sm:truncate ${selectedMeta.workout ? "font-semibold text-ink" : "italic text-muted"}`}>
                {selectedMeta.workout ? selectedMeta.workout.name : t("noSession")}
                {selectedMeta.workout && selectedMeta.assignment?.weekCount ? (
                  <span className="ml-1 text-xs font-normal text-muted">
                    ({selectedMeta.assignment.weekCount === 1
                      ? t("thisWeekOnly")
                      : t("weeksRange", { from: assignmentStartWeek, to: assignmentStartWeek + selectedMeta.assignment.weekCount - 1 })})
                  </span>
                ) : (
                  selectedMeta.workout &&
                  startedWeekNumber && <span className="ml-1 text-xs font-normal text-muted">{t("sinceWeek", { n: startedWeekNumber })}</span>
                )}
              </p>
            </div>
            <AdjustWorkoutModal
              // Key sur la semaine : la modale repart de zéro (vue, filtres)
              // quand le kiné change de semaine sans la fermer.
              key={selectedWeek.startDateKey}
              patientId={patientId}
              patientFirstName={patientFirstName}
              patientEquipment={patientEquipment}
              workout={selectedMeta.workout}
              recId={selectedMeta.assignment?.id ?? null}
              addableExercises={addableExercises}
              bodyParts={bodyParts}
              addableWorkouts={addableWorkouts.filter((w) => w.id !== selectedMeta.workout?.id)}
              adjustAction={adjustAction}
              assignAction={assignAction}
              removeAction={removeAction}
              recommendations={recommendations}
              weekStartDate={selectedWeek.startDateKey}
              weekLabel={`${selectedWeek.label} · ${selectedWeek.rangeLabel}`}
              patientConditionId={patientConditionId}
              patientStage={patientStage}
              recentIds={recentIds}
              saveAsMineAction={saveAsMineAction}
            />
            {next && (
              <form action={assignAction} className="shrink-0">
                <input type="hidden" name="patient_id" value={patientId} />
                <input type="hidden" name="week_start_date" value={selectedWeek.startDateKey} />
                <SubmitButton
                  name="workout_id"
                  value={next.id}
                  title={passCriterion ? t("nextTitleCriterion", { name: next.name, criterion: passCriterion }) : next.name}
                  aria-label={nextLabel}
                  className="inline-flex items-center gap-1 rounded-full border border-brand/40 px-3.5 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand-soft max-sm:gap-0.5 max-sm:px-2.5 max-sm:text-xs"
                >
                  <span className="max-sm:hidden">{nextLabel}</span>
                  <span className="sm:hidden">{nextShortLabel}</span>
                  <ChevronRight className="h-4 w-4" strokeWidth={2} />
                </SubmitButton>
              </form>
            )}
          </div>
        </div>

        <div className="max-sm:hidden sm:contents">
          <SegmentRow items={dayItems} height={172} scrollable={false} />
        </div>

        {/* Téléphone : les 7 jours en frise verticale, comme côté patient
            (WeekProgramme) — même couleur que la flèche du jour sur
            ordinateur (pire ressenti : rouge douleur, jaune à surveiller,
            vert fait). Les 7 lignes se partagent la hauteur restante. */}
        <ol className="relative mt-3 flex min-h-0 flex-1 flex-col max-sm:short:mt-2 sm:hidden">
          <span aria-hidden className="absolute bottom-5 left-[15px] top-5 w-0.5 bg-line" />
          {days.map((d) => {
            const key = localDateKey(d.date);
            const sessions = dayDetails[key] ?? [];
            const isToday = key === todayKey;
            const grade = gradeDay(d.hasSession, sessions.map((s) => ({ painScore: s.painScore, difficulty: s.difficulty })));
            const statusLabel = grade === "red" ? t("statusPain") : grade === "yellow" ? t("statusWatch") : d.hasSession ? t("statusDone") : t("statusNotDone");
            const dot =
              grade === "red"
                ? "border-danger bg-danger text-white"
                : grade === "yellow"
                  ? "border-warn bg-warn text-white"
                  : d.hasSession
                    ? "border-ok bg-ok text-white"
                    : isToday
                      ? "border-brand bg-surface text-brand"
                      : "border-line bg-surface text-muted";
            const row =
              grade === "red"
                ? "border-danger-soft bg-danger-soft text-danger"
                : grade === "yellow"
                  ? "border-warn-soft bg-warn-soft text-warn"
                  : d.hasSession
                    ? "border-ok-soft bg-ok-soft text-ok"
                    : isToday
                      ? "border-brand bg-brand/10 text-brand"
                      : "border-line bg-surface text-muted";
            const worstPain = sessions.reduce<number | null>((m, s) => (s.painScore != null && (m === null || s.painScore > m) ? s.painScore : m), null);
            return (
              <li key={key} className="relative flex min-h-0 flex-1 items-center">
                <button
                  type="button"
                  disabled={sessions.length === 0}
                  onClick={() => setSelectedDayKey(selectedDayKey === key ? null : key)}
                  aria-label={`${d.dayLabel} ${d.dateLabel}, ${statusLabel.toLowerCase()}${isToday ? t("ariaToday") : ""}`}
                  className="flex w-full items-center gap-3 py-0.5 text-left"
                >
                  <span className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${dot}`}>
                    {grade === "red" || grade === "yellow" ? (
                      <AlertTriangle className="h-4 w-4" strokeWidth={2.25} />
                    ) : d.hasSession ? (
                      <CheckCircle2 className="h-4 w-4" strokeWidth={2.25} />
                    ) : (
                      <Circle className="h-2.5 w-2.5 fill-current" strokeWidth={0} />
                    )}
                  </span>
                  <span className={`flex min-w-0 flex-1 items-center justify-between gap-2 rounded-xl border px-3 py-2.5 max-sm:short:py-1.5 ${row}`}>
                    <span className="flex min-w-0 items-baseline gap-2">
                      <span className="inline-block text-base font-semibold first-letter:uppercase">{d.dayLabel}</span>
                      <span className="truncate text-sm opacity-80">{d.dateLabel}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium">
                      {isToday && <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-semibold text-white">{t("today")}</span>}
                      {statusLabel}
                      {worstPain !== null && <span className="tabular-nums">· {worstPain}/10</span>}
                      {sessions.length > 0 && <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Détail du jour cliqué : nom de la séance, heure, douleur, difficulté,
          notes — l'info que le calendrier mensuel affichait « sous » la grille. */}
      {selectedDayKey && selectedDaySessions.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4" onClick={closeDayDetail}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t("dayDetail")}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-surface p-5 shadow-xl [animation:popIn_0.35s_ease-out_both]"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-base font-semibold text-ink">{t("dayDetail")}</h2>
              <button type="button" aria-label={t("close")} onClick={closeDayDetail} className="rounded-full p-1 text-muted hover:bg-app-bg hover:text-ink">
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
            <div className="mt-3 flex flex-col gap-4">
              {selectedDaySessions.map((s) => {
                const painHigh = s.painScore != null && s.painScore >= WEEK_PAIN_ALERT;
                return (
                  <div key={s.logId}>
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                      {painHigh ? (
                        <AlertTriangle className="h-4 w-4 shrink-0 text-danger" strokeWidth={1.75} />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-ok" strokeWidth={1.75} />
                      )}
                      {s.workoutName ?? t("session")}
                    </p>
                    <p className="mt-1 text-xs text-muted">{t("finishedAt", { time: s.time })}</p>
                    <ul className="mt-2 space-y-1 text-xs text-muted">
                      {s.durationMinutes != null && <li>{s.durationMinutes} min</li>}
                      {s.painScore != null && <li className={painHigh ? "font-semibold text-danger" : ""}>{t("painScore", { score: s.painScore })}</li>}
                      {s.difficulty != null && <li>{t("difficultyScore", { score: s.difficulty })}</li>}
                      {s.notes && <li>{t("notesQuote", { notes: s.notes })}</li>}
                    </ul>
                    {/* Exercice par exercice (Philippe, 2026-11-02) : lequel gêne, lequel est passé. */}
                    {s.exercises && s.exercises.length > 0 && (
                      <ul className="mt-2 max-h-56 space-y-1 overflow-y-auto border-t border-line pt-2">
                        {s.exercises.map((ex, i) => (
                          <li key={i} className="flex items-center justify-between gap-2 text-xs">
                            <span className={`min-w-0 truncate ${ex.status === "skipped" ? "text-muted line-through" : "text-ink"}`}>{ex.name}</span>
                            <span className="flex shrink-0 items-center gap-1.5 tabular-nums">
                              {ex.status === "skipped" ? (
                                <span className="rounded-full bg-warn-soft px-1.5 py-0.5 font-medium text-warn">{t("skipped")}</span>
                              ) : (
                                <>
                                  {ex.pain != null && <span className={ex.pain >= WEEK_PAIN_ALERT ? "font-semibold text-danger" : "text-muted"}>{t("painShort", { score: ex.pain })}</span>}
                                  {ex.difficulty != null && <span className="text-muted">{t("difficultyShort", { score: ex.difficulty })}</span>}
                                  <CheckCircle2 className="h-3.5 w-3.5 text-ok" strokeWidth={2} aria-label={t("done")} />
                                </>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {currentWeekModal}
    </div>
  );
}
