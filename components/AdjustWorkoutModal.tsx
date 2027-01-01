"use client";

import { useSearchParams } from "next/navigation";
import FormDone from "@/components/FormDone";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useLocale, useTranslations } from "next-intl";
import { intlTag } from "@/lib/i18n/translator";
import type { Locale } from "@/i18n/locales";
import { isPhoneFormat } from "@/lib/phoneFormat";
import Link from "@/components/AppLink";
import { track } from "@/lib/analytics/track";
import { CalendarRange, Check, ChevronDown, ChevronLeft, Plus, Repeat, Search, Trash2, X } from "lucide-react";
import { levelNeighbours, STAGE_ORDER } from "@/lib/exercise/levelStep";
import { PHASE_NUMBER, phaseDoseFor, type Stage } from "@/lib/exercise/phasePlan";
import type { Recommendation } from "@/lib/exercise/variants";
import { type BodyPart } from "@/lib/exercise/category";
import SubmitButton from "@/components/SubmitButton";
import ExerciseIllustration from "@/components/ExerciseIllustration";
import { preloadDrawings } from "@/lib/exercise/preloadDrawings";
import BodyPartIllustration from "@/components/BodyPartIllustration";
import ExerciseLibraryPicker from "@/components/ExerciseLibraryPicker";
import ExerciseInfoModal from "@/components/ExerciseInfoModal";
import { addWeeksToKey } from "@/lib/exercise/activeRecommendation";
import { thisWeekStartDateKey } from "@/lib/patient/weeks";
import WorkoutChooser, { InfoButton, MissingEquipmentPill } from "@/components/WorkoutChooser";
import DoseInputs from "@/components/DoseInputs";
import type { ExerciseDose } from "@/lib/exercise/prescription";
import { exerciseNameMatches } from "@/lib/exercise/exerciseNames";

/** Choix « jusqu'à quand ? » (null = jusqu'à la prochaine séance). */
const DURATION_CHOICES: (number | null)[] = [null, 1, 2, 3, 4, 6, 8, 12];

/** `equipment` : matériel indispensable à l'exercice (exercises.equipment, migration 0065).
 *  `doseKind` : exercice en répétitions, en maintien ou en durée (lu dans la
 *  consigne) — seuls les exercices en répétitions reçoivent la dose de la phase. */
export type ModalExercise = {
  id: string;
  name: string;
  equipment?: string[] | null;
  dose?: ExerciseDose | null;
  doseKind?: "reps" | "hold" | "duration";
  /** Exercice d'origine, quand celui-ci le remplace faute de matériel chez le
   *  patient (lib/exercise/equipmentSwaps.ts). */
  swappedFrom?: string | null;
};
export type AddableExercise = ModalExercise & { bodyPartIds: string[]; searchKeywords?: string[] | null };

export type AddableWorkout = {
  id: string;
  name: string;
  /** Pour « plus facile / plus difficile » (lib/exercise/levelStep.ts). */
  conditionId?: string | null;
  stage?: string | null;
  description: string | null;
  durationMinutes: number | null;
  timesPerWeek: number | null;
  stageLabel: string | null;
  /** Séances span every condition now, not just the patient's assigned one —
   *  shown as a group header so a long list stays scannable. */
  conditionName: string | null;
  /** Link to the séance editor — only set for séances this instructor owns
   *  (platform séances stay read-only, same rule as everywhere else). */
  editHref: string | null;
  exerciseNames: string[];
  /** Les exercices eux-mêmes (avec leur dose) : la séance peut être modifiée
   *  pour ce patient avant d'être appliquée. */
  exercises: ModalExercise[];
  /** Zone de la séance : celle de sa pathologie (lib/exercise/category.ts,
   *  seanceBodyPartIds), pas toutes celles que touchent ses exercices. */
  bodyPartIds: string[];
};

/** « Changements recommandés » (Philippe, 2026-11-02) : en haut de la colonne
 *  de droite, avant la bibliothèque, une variante plus facile / plus difficile
 *  des exercices de la séance (lib/exercise/variants.ts). « Remplacer » coche
 *  l'ancien exercice « à retirer » et ajoute la variante ; un 2e clic annule. */
function RecommendedChanges({
  items,
  removeIds,
  addIds,
  onSwap,
}: {
  items: Recommendation[];
  removeIds: Set<string>;
  addIds: Set<string>;
  onSwap: (r: Recommendation, on: boolean) => void;
}) {
  const t = useTranslations("exercise.adjust");
  // Repliée par défaut (Philippe, 2026-11-17 : la liste prenait la place du
  // choix des exercices) : une seule ligne, ouverte au clic.
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  if (items.length === 0) return null;
  const applied = items.filter((r) => removeIds.has(r.forId) && addIds.has(r.alt.id)).length;
  return (
    <section aria-label={t("recommendedChanges")} className="shrink-0 rounded-xl border border-line bg-surface">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={listId}
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left hover:bg-app-bg"
      >
        <span className="text-xs font-semibold uppercase tracking-wide text-muted">{t("recommendedChanges")}</span>
        <span className="rounded-full bg-app-bg px-2 py-0.5 text-[11px] font-semibold text-ink">{items.length}</span>
        {applied > 0 && <span className="text-xs font-medium text-ok">{t("recommendedApplied", { count: applied })}</span>}
        <ChevronDown aria-hidden className={`ml-auto h-4 w-4 text-muted transition-transform ${expanded ? "rotate-180" : ""}`} />
      </button>
      {expanded && (
      <ul id={listId} className="max-h-32 space-y-1.5 overflow-y-auto px-3 pb-3 pr-2">
        {items.map((r) => {
          const on = removeIds.has(r.forId) && addIds.has(r.alt.id);
          return (
            <li key={`${r.forId}-${r.alt.id}`} className="flex items-center gap-2 rounded-lg bg-app-bg px-2.5 py-1.5 text-sm">
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${r.kind === "easier" ? "bg-ok-soft text-ok" : "bg-brand-soft text-brand-dark"}`}>
                {r.kind === "easier" ? t("easier") : t("harder")}
              </span>
              <span className="min-w-0 flex-1 truncate text-ink" title={`${r.forName} → ${r.alt.name}`}>
                <span className="text-muted">{r.forName}</span>
                {r.reason && <span className="text-danger"> ({r.reason})</span>}
                <span className="text-muted"> → </span>
                <span className="font-medium">{r.alt.name}</span>
              </span>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => onSwap(r, !on)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${on ? "bg-ok text-white" : "border border-line bg-surface text-ink hover:bg-app-bg"}`}
              >
                {on ? t("replaced") : t("replace")}
              </button>
            </li>
          );
        })}
      </ul>
      )}
    </section>
  );
}

/** Pastilles « Jusqu'à quand ? » : « Sans limite » par défaut, puis 1 à 12
 *  semaines (Philippe, 2026-11-05, proposition 3 : plus d'écran à part). */
function DurationPills({ value, onChange, summary }: { value: string; onChange: (v: string) => void; summary: ReactNode }) {
  const t = useTranslations("exercise.adjust");
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1.5 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:[scrollbar-width:none]">
      <span className="shrink-0 text-sm font-medium text-ink">{t("untilWhen")}</span>
      <div role="radiogroup" aria-label={t("untilWhenAria")} className="flex shrink-0 items-center gap-1">
        {DURATION_CHOICES.map((n) => {
          const v = n === null ? "" : String(n);
          const selected = value === v;
          return (
            <button
              key={v || "open"}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={n === null ? t("noLimit") : t("weeksAria", { count: n })}
              onClick={() => onChange(v)}
              className={`shrink-0 rounded-full border text-xs font-medium transition-colors ${n === null ? "mr-1 px-3 py-1.5" : "h-8 w-8"} ${
                selected ? "border-brand bg-brand text-white" : "border-line bg-surface text-ink hover:border-brand/50"
              }`}
            >
              {n === null ? t("noLimit") : n}
            </button>
          );
        })}
        <span className="ml-0.5 text-xs text-muted">{t("weeksShort")}</span>
      </div>
      <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted max-sm:hidden">
        <CalendarRange className="h-3.5 w-3.5 shrink-0 text-brand" strokeWidth={1.75} />
        {summary}
      </span>
    </div>
  );
}

/** La composition d'une séance pour CE patient : à gauche ses exercices
 *  (toucher = retirer, dose dessous), à droite la bibliothèque pour en
 *  ajouter. Partagée par « Ajuster la séance » et par la séance choisie avant
 *  de l'appliquer (Philippe, 2026-11-05 : « pouvoir y ajouter / enlever ce qui
 *  les arrange au moment d'assigner une séance »). */
function SeanceComposer({
  title,
  hint,
  exercises,
  stage,
  removeIds,
  setRemoveIds,
  addIds,
  setAddIds,
  addableExercises,
  bodyParts,
  patientEquipment,
  patientFirstName,
  phoneTab,
  onDoseEdit,
  onInfo,
  extra,
  recentIds,
}: {
  title: string;
  hint: string;
  exercises: ModalExercise[];
  stage: string | null | undefined;
  removeIds: Set<string>;
  setRemoveIds: (f: (s: Set<string>) => Set<string>) => void;
  addIds: Set<string>;
  setAddIds: (f: (s: Set<string>) => Set<string>) => void;
  addableExercises: AddableExercise[];
  bodyParts: BodyPart[];
  patientEquipment: string[] | null;
  patientFirstName: string;
  phoneTab: "current" | "add";
  onDoseEdit: () => void;
  onInfo: (ex: { id: string; name: string }) => void;
  extra?: ReactNode;
  recentIds?: string[];
}) {
  const t = useTranslations("exercise.adjust");
  const inSeance = useMemo(() => new Set(exercises.map((e) => e.id)), [exercises]);
  const library = useMemo(() => addableExercises.filter((e) => !inSeance.has(e.id)), [addableExercises, inSeance]);
  return (
    // Sur desktop chaque colonne scrolle indépendamment (min-h-0 +
    // overflow-y-auto) ; sur mobile la grille entière scrolle.
    <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto px-6 py-4 sm:max-md:flex sm:max-md:flex-col sm:max-md:*:shrink-0 max-sm:block max-sm:overflow-hidden max-sm:px-4 max-sm:py-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:overflow-hidden">
      {/* La séance : un panneau à part, sur fond gris, pour bien la
          distinguer de la bibliothèque à droite. */}
      <section className={`flex min-h-0 flex-col sm:max-md:shrink-0 rounded-xl border border-line bg-app-bg p-4 max-sm:h-full max-sm:border-0 max-sm:bg-transparent max-sm:p-0 ${phoneTab === "current" ? "" : "max-sm:hidden"}`}>
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">{title}</p>
          <span className="text-xs text-muted">
            {t("exerciseCount", { count: exercises.length })}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted max-sm:mt-0">
          <span className="max-sm:hidden">{hint}</span>
          <span className="sm:hidden">{t("tapToRemove")}</span>
        </p>
        <ul className="mt-3 grid grid-cols-2 content-start gap-2 max-sm:mt-2 max-sm:min-h-0 max-sm:flex-1 max-sm:overflow-y-auto md:min-h-0 md:flex-1 md:overflow-y-auto md:pr-1">
          {exercises.map((ex) => {
            const marked = removeIds.has(ex.id);
            return (
              <li key={ex.id} className="relative flex flex-col">
                <InfoButton name={ex.name} onOpen={() => onInfo({ id: ex.id, name: ex.name })} />
                <button
                  type="button"
                  data-guide="exercise-remove"
                  onClick={() => setRemoveIds((s) => toggled(s, ex.id))}
                  className={`flex w-full flex-1 flex-col items-center gap-1.5 rounded-xl border p-2.5 text-center text-sm transition-colors ${
                    marked ? "border-danger/30 bg-danger-soft text-danger line-through" : "border-line bg-surface text-ink hover:border-danger/30"
                  }`}
                >
                  <ExerciseIllustration name={ex.name} className={`h-16 w-full shrink-0 md:h-20 ${marked ? "text-danger" : "text-brand"}`} />
                  <span className="line-clamp-2 min-h-[2.5em] text-[13px] leading-tight">{ex.name}</span>
                  {ex.swappedFrom && (
                    <span title={t("swappedTitle", { name: patientFirstName, from: ex.swappedFrom })} className="line-clamp-2 text-[10px] leading-tight text-muted no-underline">
                      {t("swappedFrom", { from: ex.swappedFrom })}
                    </span>
                  )}
                  {!marked && <MissingEquipmentPill required={ex.equipment} owned={patientEquipment} firstName={patientFirstName} />}
                  {marked ? (
                    <span className="flex items-center gap-1 text-xs font-medium no-underline">
                      {t("toRemove")} <X className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                  ) : (
                    <Check className="h-4 w-4 text-brand" strokeWidth={2} />
                  )}
                </button>
                {!marked && <DoseInputs exerciseId={ex.id} exerciseName={ex.name} dose={ex.dose} onEdit={onDoseEdit} />}
              </li>
            );
          })}
          {[...addIds].map((id) => {
            const ex = addableExercises.find((e) => e.id === id);
            if (!ex) return null;
            // Dose de la phase pré-remplie (proposition 5) : le kiné ne touche que ce qui diffère.
            const phaseDose = phaseDoseFor(stage, ex.doseKind);
            return (
              <li key={`new-${id}`} className="relative flex flex-col">
                <InfoButton name={ex.name} onOpen={() => onInfo({ id: ex.id, name: ex.name })} />
                <button
                  type="button"
                  onClick={() => setAddIds((s) => toggled(s, id))}
                  className="flex w-full flex-1 flex-col items-center gap-1.5 rounded-xl border border-ok/30 bg-ok-soft p-2.5 text-center text-sm text-ok transition-colors"
                >
                  <ExerciseIllustration name={ex.name} className="h-16 w-full shrink-0 text-ok md:h-20" />
                  <span className="line-clamp-2 min-h-[2.5em] text-[13px] leading-tight">{ex.name}</span>
                  <MissingEquipmentPill required={ex.equipment} owned={patientEquipment} firstName={patientFirstName} />
                  <span className="text-xs font-medium">{t("added")}</span>
                </button>
                <DoseInputs exerciseId={ex.id} exerciseName={ex.name} dose={phaseDose} onEdit={onDoseEdit} />
              </li>
            );
          })}
          {exercises.length === 0 && addIds.size === 0 && <li className="col-span-2 text-sm text-muted">{t("empty")}</li>}
        </ul>
      </section>

      <div className={`flex min-h-0 min-w-0 flex-col gap-3 sm:max-md:shrink-0 ${phoneTab === "add" ? "max-sm:h-full" : "max-sm:hidden"}`}>
        {extra}
        <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)]">
          <ExerciseLibraryPicker
            exercises={library}
            bodyParts={bodyParts}
            selectedIds={addIds}
            onToggle={(id) => setAddIds((set) => toggled(set, id))}
            patientEquipment={patientEquipment}
            patientFirstName={patientFirstName}
            recentIds={recentIds}
          />
        </div>
      </div>
    </div>
  );
}

function toggled(set: Set<string>, id: string) {
  const next = new Set(set);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}

// The single place a kiné manages a patient's séance: assign one if none is
// set yet, adjust its exercises, or replace it with a different one — all
// from the same button, instead of a separate "Ajuster" button up top and a
// separate queue/reorder list further down the page (a patient has at most
// one recommended séance at a time now, see actions.ts).
export default function AdjustWorkoutModal({
  patientId,
  patientFirstName,
  patientEquipment = null,
  patientConditionId = null,
  patientStage = null,
  workout,
  recId,
  addableExercises,
  bodyParts,
  addableWorkouts,
  adjustAction,
  assignAction,
  removeAction,
  weekStartDate,
  weekLabel,
  recommendations,
  recentIds,
  saveAsMineAction,
  hideTrigger = false,
  openOnEvent,
}: {
  /** Pas de bouton : la fenêtre ne s'ouvre que par `openOnEvent` (« Ajuster
   *  la séance » dans l'en-tête de la fiche, 2026-11-08). */
  hideTrigger?: boolean;
  /** Nom d'un événement `window` qui ouvre la fenêtre (ADJUST_CURRENT_WEEK_EVENT). */
  openOnEvent?: string;
  /** Variantes plus faciles / plus difficiles, calculées pour la séance de la
   *  semaine en cours (forWorkoutId) ; masquées pour une autre séance. */
  recommendations?: { forWorkoutId: string; items: Recommendation[] } | null;
  patientId: string;
  patientFirstName: string;
  /** Matériel déclaré par le patient à l'onboarding ; null = inconnu (aucun signalement). */
  patientEquipment?: string[] | null;
  /** Pathologie du patient et phase déclarée : présélectionnées dans
   *  « Choisir une séance » (proposition 1). */
  patientConditionId?: string | null;
  patientStage?: string | null;
  /** `isPatientCopy` : séance déjà ajustée pour ce patient — elle peut être
   *  enregistrée dans « Mes séances » pour la réutiliser (proposition 7). */
  workout: { id: string; name: string; exercises: ModalExercise[]; conditionId?: string | null; stage?: string | null; isPatientCopy?: boolean } | null;
  /** Copie une séance dans « Mes séances » (duplicateSeance). */
  saveAsMineAction?: (formData: FormData) => void;
  /** `patient_recommended_workouts.id` for the current workout, if any — needed
   *  to unassign it and (adjust) to repoint exactly that row at the copy. */
  recId: string | null;
  /** Monday ("YYYY-MM-DD") of the week the kiné is assigning FROM — the
   *  selected week in the frise (KineWeekProgramme). Omitted = this week. */
  weekStartDate?: string;
  /** Human label of that week ("Semaine 4 · 21 sept. – 27 sept."), shown in
   *  the header so the kiné knows which period they're changing. */
  weekLabel?: string;
  addableExercises: AddableExercise[];
  bodyParts: BodyPart[];
  addableWorkouts: AddableWorkout[];
  adjustAction: (formData: FormData) => Promise<void>;
  assignAction: (formData: FormData) => void;
  removeAction: (formData: FormData) => void;
  /** Exercices de ses dernières séances (« Récents »). */
  recentIds?: string[];
}) {
  const t = useTranslations("exercise.adjust");
  const locale = useLocale() as Locale;
  const [open, setOpen] = useState(false);
  // Exercice dont la démonstration est ouverte par le (i).
  const [info, setInfo] = useState<{ id: string; name: string } | null>(null);
  const [view, setView] = useState<"exercises" | "template">(workout ? "exercises" : "template");
  const [removeIds, setRemoveIds] = useState<Set<string>>(new Set());
  const [addIds, setAddIds] = useState<Set<string>>(new Set());
  const [qTemplate, setQTemplate] = useState("");
  // Pendant combien de semaines la séance choisie s'applique ("" = jusqu'à
  // la prochaine séance attribuée) — migration 0059, Philippe 2026-10-01.
  const [weekCount, setWeekCount] = useState("");
  // Séance ouverte pour la voir / la modifier avant de l'appliquer.
  const [pickedId, setPickedId] = useState<string | null>(null);
  // Séance montrée dans l'aperçu de la liste (null = la première).
  const [previewId, setPreviewId] = useState<string | null>(null);
  // « Retirer cette séance » demande une confirmation (action destructive).
  const [confirmRemove, setConfirmRemove] = useState(false);
  // Téléphone (Philippe, 2026-10-12) : la fenêtre prend tout l'écran et se
  // déroule en deux temps. D'abord la séance seule, en blocs 2 par rangée
  // (toucher un exercice = le retirer), avec « Ajouter un exercice » en bas,
  // qui ouvre la bibliothèque plein écran.
  const [phoneTab, setPhoneTab] = useState<"current" | "add">("current");
  // « Changer de séance » sur téléphone (Philippe, 2026-12-30 : « trop
  // d'informations d'un coup ») : une page à la fois, la zone du corps, puis
  // ses séances, puis la séance. Pathologie du patient connue, ou peu de
  // séances : la première page est sautée.
  const [phoneStep, setPhoneStep] = useState<"zone" | "list" | "session">("list");
  // Zones qui ont au moins une séance : les autres mèneraient à une liste vide.
  const workoutZones = bodyParts.filter((bp) => addableWorkouts.some((w) => w.bodyPartIds.includes(bp.id)));
  const firstBodyPartId = workoutZones[0]?.id ?? null;
  const [templateBodyPartId, setTemplateBodyPartId] = useState<string | null>(firstBodyPartId);

  // « Par pathologie » (proposition 1) : la pathologie du patient et sa phase
  // sont présélectionnées ; « Par zone » garde les cases par partie du corps.
  const conditionOptions = useMemo(() => {
    const m = new Map<string, string>();
    for (const w of addableWorkouts) if (w.conditionId) m.set(w.conditionId, w.conditionName ?? t("noPathology"));
    return [...m.entries()]
      .map(([id, name]) => ({ id, name }))
      .sort((a, b) => (a.id === patientConditionId ? -1 : b.id === patientConditionId ? 1 : a.name.localeCompare(b.name, "fr")));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [addableWorkouts, patientConditionId]);
  const initialFilter = () => {
    const hasCondition = !!patientConditionId && addableWorkouts.some((w) => w.conditionId === patientConditionId);
    const stage =
      hasCondition && patientStage && addableWorkouts.some((w) => w.conditionId === patientConditionId && w.stage === patientStage)
        ? (patientStage as Stage)
        : null;
    return { mode: (hasCondition ? "pathology" : "zone") as "pathology" | "zone", conditionId: hasCondition ? patientConditionId : null, stage };
  };
  const [filterMode, setFilterMode] = useState<"pathology" | "zone">(() => initialFilter().mode);
  const [conditionFilter, setConditionFilter] = useState<string | null>(() => initialFilter().conditionId ?? conditionOptions[0]?.id ?? null);
  const [stageFilter, setStageFilter] = useState<Stage | null>(() => initialFilter().stage);

  const removeFormId = useId();
  const saveFormId = useId();
  // Séance un niveau en dessous / au-dessus, même condition (phase voisine).
  const level = workout
    ? levelNeighbours(
        { id: workout.id, conditionId: workout.conditionId ?? null, stage: workout.stage ?? null },
        addableWorkouts.map((w) => ({ id: w.id, conditionId: w.conditionId ?? null, stage: w.stage ?? null })),
      )
    : { easier: null, harder: null };
  const easierWorkout = addableWorkouts.find((w) => w.id === level.easier) ?? null;
  // Une dose (séries × répétitions) modifiée compte comme un changement.
  const [doseEdited, setDoseEdited] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const resetEdits = () => {
    setRemoveIds(new Set());
    setAddIds(new Set());
    setDoseEdited(false);
    setPhoneTab("current");
  };

  // Dessins prêts avant le clic : les séances de sa pathologie d'abord, puis
  // les autres, dès que la page est au repos.
  useEffect(() => {
    const load = () => {
      const own = addableWorkouts.filter((w) => w.conditionId === patientConditionId);
      preloadDrawings([...own, ...addableWorkouts].flatMap((w) => w.exerciseNames));
    };
    if (!("requestIdleCallback" in window)) {
      const id = setTimeout(load, 600);
      return () => clearTimeout(id);
    }
    const id = requestIdleCallback(load, { timeout: 1500 });
    return () => cancelIdleCallback(id);
  }, [addableWorkouts, patientConditionId]);

  const firstPhoneStep = (conditionId: string | null) => (conditionId || addableWorkouts.length <= 3 || bodyParts.length === 0 ? "list" : "zone");

  const openModal = () => {
    setView(workout ? "exercises" : "template");
    setTemplateBodyPartId(firstBodyPartId);
    const f = initialFilter();
    setFilterMode(f.mode);
    setConditionFilter(f.conditionId ?? conditionOptions[0]?.id ?? null);
    // Téléphone : pas de filtres à l'écran, donc toutes les phases, groupées.
    setStageFilter(isPhoneFormat() ? null : f.stage);
    setPhoneStep(firstPhoneStep(f.conditionId));
    setPhoneTab("current");
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    resetEdits();
    setQTemplate("");
    setConfirmRemove(false);
    setPickedId(null);
    setPreviewId(null);
    setWeekCount("");
    triggerRef.current?.focus();
  };

  const pick = (id: string) => {
    resetEdits();
    setPickedId(id);
  };
  const backToList = () => {
    resetEdits();
    setPickedId(null);
  };

  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
      ).filter((el) => !el.hasAttribute("disabled") && el.getClientRects().length > 0);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeEl = document.activeElement;
      if (e.shiftKey) {
        if (activeEl === first || !panel.contains(activeEl)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (activeEl === last || !panel.contains(activeEl)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Verrouille le scroll de la page derrière la modale (Philippe, 2026-09-09 :
  // « empêcher de scroller derrière »). On restaure la valeur précédente à la
  // fermeture plutôt que de la vider, au cas où une autre couche l'aurait
  // déjà posée.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const stageRank = (s: string | null | undefined) => {
    const i = STAGE_ORDER.indexOf((s ?? "") as Stage);
    return i < 0 ? 99 : i;
  };
  const templateQuery = qTemplate.trim().toLowerCase();
  const filteredWorkouts = useMemo(() => {
    if (templateQuery) {
      return addableWorkouts.filter(
        (w) => w.name.toLowerCase().includes(templateQuery) || w.exerciseNames.some((n) => exerciseNameMatches(n, templateQuery)),
      );
    }
    // The category tiles only render once there's enough séances to be worth
    // filtering (same threshold as the search box above them) — below that,
    // there's no filter UI, so nothing may be silently hidden.
    if (addableWorkouts.length <= 3) return addableWorkouts;
    if (filterMode === "pathology") {
      return addableWorkouts
        .filter((w) => w.conditionId === conditionFilter && (!stageFilter || w.stage === stageFilter))
        .sort((a, b) => stageRank(a.stage) - stageRank(b.stage) || a.name.localeCompare(b.name, "fr"));
    }
    return templateBodyPartId ? addableWorkouts.filter((w) => w.bodyPartIds.includes(templateBodyPartId)) : addableWorkouts;
  }, [addableWorkouts, templateBodyPartId, templateQuery, filterMode, conditionFilter, stageFilter]);

  // Les mouvements de l'aperçu : ceux de la première séance avant même
  // l'ouverture, ceux des autres séances de la liste une fois la fenêtre ouverte.
  useEffect(() => {
    const id = setTimeout(() => preloadDrawings(filteredWorkouts.slice(0, open ? 12 : 1).flatMap((w) => w.exerciseNames), true), open ? 0 : 400);
    return () => clearTimeout(id);
  }, [open, filteredWorkouts]);

  const workoutCountByBodyPart = useMemo(() => {
    const counts = new Map<string, number>();
    for (const w of addableWorkouts) for (const bpId of w.bodyPartIds) counts.set(bpId, (counts.get(bpId) ?? 0) + 1);
    return counts;
  }, [addableWorkouts]);
  const stageCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const w of addableWorkouts) if (w.conditionId === conditionFilter && w.stage) counts.set(w.stage, (counts.get(w.stage) ?? 0) + 1);
    return counts;
  }, [addableWorkouts, conditionFilter]);

  const removed = removeIds.size;
  const added = addIds.size;
  const noChanges = removed === 0 && added === 0 && !doseEdited;
  const picked = pickedId ? (addableWorkouts.find((w) => w.id === pickedId) ?? null) : null;
  // La séance en cours de composition : celle de la semaine (« Ajuster ») ou
  // celle qu'on s'apprête à appliquer.
  const composing = view === "exercises" && workout ? workout : picked;
  const wouldBeEmpty = Boolean(
    composing && composing.exercises.length > 0 && composing.exercises.every((e) => removeIds.has(e.id)) && addIds.size === 0,
  );

  // Page affichée sur téléphone, et ce que fait sa flèche de retour.
  const choosing = view === "template" && !picked;
  const previewed = filteredWorkouts.find((w) => w.id === previewId) ?? filteredWorkouts[0] ?? null;
  const phonePage = phoneStep === "session" && !previewed ? "list" : phoneStep;
  const phoneTitle =
    phonePage === "zone"
      ? t("whichArea")
      : phonePage === "session"
        ? previewed?.name
        : templateQuery || addableWorkouts.length <= 3
          ? t("choose")
          : filterMode === "pathology"
            ? conditionOptions.find((c) => c.id === conditionFilter)?.name
            : bodyParts.find((b) => b.id === templateBodyPartId)?.label;
  const phoneBack = !choosing
    ? null
    : phonePage === "session"
      ? () => setPhoneStep("list")
      : phonePage === "list" && addableWorkouts.length > 3 && bodyParts.length > 0
        ? () => {
            setQTemplate("");
            setPhoneStep("zone");
          }
        : workout
          ? () => {
              resetEdits();
              setView("exercises");
            }
          : null;

  const triggerDisabled = !workout && addableWorkouts.length === 0;
  // Ouverture depuis un autre bouton (en-tête de la fiche patient). Sans
  // tableau de dépendances : l'écouteur appelle toujours l'openModal à jour.
  useEffect(() => {
    if (!openOnEvent) return;
    const onOpen = () => {
      if (!triggerDisabled && !open) openModal();
    };
    window.addEventListener(openOnEvent, onOpen);
    return () => window.removeEventListener(openOnEvent, onOpen);
  });
  // Retour de « Créer une séance » (?creee=<id>) : la nouvelle séance s'ouvre,
  // prête à être appliquée. Une seule fenêtre s'en charge, celle de l'en-tête.
  const createdId = useSearchParams().get("creee");
  const createdSeen = useRef(false);
  useEffect(() => {
    if (!openOnEvent || !createdId || createdSeen.current || !addableWorkouts.some((w) => w.id === createdId)) return;
    const id = window.setTimeout(() => {
      createdSeen.current = true;
      openModal();
      setView("template");
      setPhoneStep("session");
      pick(createdId);
    }, 0);
    return () => window.clearTimeout(id);
  });
  // Période choisie : à partir de la semaine sélectionnée dans la frise.
  const fromKey = weekStartDate ?? thisWeekStartDateKey();
  const shortDate = (d: Date) => d.toLocaleDateString(intlTag(locale), { day: "numeric", month: "short", timeZone: "UTC" });
  const startLabel = shortDate(new Date(`${fromKey}T12:00:00Z`));
  // Dernier jour (dimanche) d'une période de n semaines.
  const endLabel = (n: number) => {
    const d = new Date(`${addWeeksToKey(fromKey, n)}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() - 1);
    return shortDate(d);
  };
  const bold = (c: ReactNode) => <span className="font-semibold text-ink">{c}</span>;
  const periodSummary = weekCount ? (
    <span>{t.rich("fromTo", { start: startLabel, end: endLabel(Number(weekCount)), b: bold })}</span>
  ) : (
    <span>{t.rich("fromOpen", { start: startLabel, b: bold })}</span>
  );
  const changeHiddenInputs = (
    <>
      {[...removeIds].map((id) => (
        <input key={`r-${id}`} type="hidden" name="remove_ids" value={id} />
      ))}
      {[...addIds].map((id) => (
        <input key={`a-${id}`} type="hidden" name="add_ids" value={id} />
      ))}
    </>
  );
  const changeCounters = wouldBeEmpty ? (
    <span className="text-xs text-danger">{t("atLeastOne")}</span>
  ) : (
    <>
      {removed > 0 && <span className="rounded-full bg-danger-soft px-3 py-1 text-xs font-medium text-danger">{t("removedCount", { count: removed })}</span>}
      {added > 0 && <span className="rounded-full bg-ok-soft px-3 py-1 text-xs font-medium text-ok">{t("addedCount", { count: added })}</span>}
    </>
  );
  // Téléphone, page « Ajouter un exercice » : un seul bouton pour revenir.
  const phoneAddFooter =
    phoneTab === "add" ? (
      <div className="hidden border-t border-line px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2.5 max-sm:block">
        <button type="button" data-guide="phone-back" onClick={() => setPhoneTab("current")} className="w-full rounded-full bg-brand py-2.5 text-sm font-semibold text-white">
          {added > 0 ? t("doneAdded", { count: added }) : t("backToSession")}
        </button>
      </div>
    ) : null;
  const phoneAddButton = (
    <button
      type="button"
      data-guide="phone-add"
      onClick={() => setPhoneTab("add")}
      className="hidden flex-1 items-center justify-center gap-1 rounded-full border border-brand/40 bg-brand-soft px-2 py-2.5 text-[13px] font-semibold text-brand max-sm:inline-flex"
    >
      <Plus className="h-4 w-4 shrink-0" strokeWidth={2} />
      {t("addExercise")}
    </button>
  );

  return (
    <>
      {!hideTrigger && (
      <button
        ref={triggerRef}
        type="button"
        data-guide="choose"
        onClick={openModal}
        disabled={triggerDisabled}
        title={triggerDisabled ? t("noneAvailable") : undefined}
        className="inline-flex shrink-0 items-center rounded-full bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
      >
        {/* « Ajuster / changer » : le même bouton ouvre les deux (modifier les
            exercices, ou « Changer de séance ») — Philippe, 2026-10-02. */}
        {workout ? t("adjust") : t("choose")}
      </button>
      )}

      {/* Portail vers document.body, comme NewSeanceModal : un ancêtre avec
          un `transform` (animation d'entrée) limiterait sinon le fond
          assombri à une partie de l'écran. Ouvert seulement au clic, donc
          toujours côté navigateur. */}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="chooser-backdrop fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 max-sm:p-0" onClick={close}>
            <div
              ref={panelRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label={view === "exercises" && workout ? t("adjustAria", { name: workout.name }) : t("choose")}
              onClick={(e) => e.stopPropagation()}
              // Plein écran (presque) sur desktop : hauteur fixe à 90vh pour que
              // les colonnes se partagent l'espace et scrollent chacune de leur
              // côté (Philippe, 2026-09-09).
              className="chooser-panel flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl bg-surface shadow-2xl outline-none max-sm:h-dvh max-sm:max-w-none max-sm:rounded-none max-sm:pt-[env(safe-area-inset-top)]"
            >
              {/* Titre + précision sur UNE ligne (Philippe, 2026-10-02). */}
              <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-3 max-sm:gap-2 max-sm:px-4 max-sm:py-2.5">
                {phoneBack && (
                  <button type="button" onClick={phoneBack} aria-label={t("back")} className="-ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink sm:hidden">
                    <ChevronLeft className="h-5 w-5" strokeWidth={2} />
                  </button>
                )}
                <div className="flex min-w-0 items-baseline gap-3 max-sm:flex-1 max-sm:flex-col max-sm:items-stretch max-sm:gap-0">
                  <h2 className="shrink-0 text-lg font-semibold text-ink max-sm:text-base">
                    {choosing && <span className="line-clamp-2 leading-tight sm:hidden">{phoneTitle ?? t("choose")}</span>}
                    <span className={choosing ? "max-sm:hidden" : undefined}>
                    {composing ? (
                      <>
                        <span className={phoneTab === "add" ? "max-sm:hidden" : ""}>{picked && view === "template" ? t("picked") : t("adjust")}</span>
                        {phoneTab === "add" && <span className="sm:hidden">{t("addExercise")}</span>}
                      </>
                    ) : workout ? (
                      t("change")
                    ) : (
                      t("sessionFor", { name: patientFirstName })
                    )}
                    </span>
                  </h2>
                  <p className="truncate text-sm text-muted max-sm:text-xs">
                    {composing
                      ? t("forPatientOnly", { name: composing.name, patient: patientFirstName })
                      : workout
                        ? t("weekReplaces", { week: weekLabel ?? t("thisWeek"), name: workout.name })
                        : (weekLabel ?? t("thisWeek"))}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {/* « Créer une séance » (Philippe, 2026-10-02) : mène au
                      formulaire « Nouvelle séance » de Mes séances, déjà ouvert. */}
                  {view === "template" && !picked && (
                    <Link
                      href={`/dashboard/seances?nouvelle=1&retour=/dashboard/patients/${patientId}`}
                      aria-label={t("create")}
                      className={`mr-1 inline-flex items-center gap-1.5 rounded-full bg-brand-dark px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand max-sm:h-9 max-sm:w-9 max-sm:justify-center max-sm:p-0 ${phonePage === "session" ? "max-sm:hidden" : ""}`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2} />
                      <span className="max-sm:hidden">{t("create")}</span>
                    </Link>
                  )}
                  {/* Recherche de séance dans l'en-tête : la ligne du dessous
                      reste entière pour les filtres. */}
                  {view === "template" && !picked && addableWorkouts.length > 3 && (
                    <label className="relative hidden w-56 md:block">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.75} />
                      <input
                        type="search"
                        value={qTemplate}
                        onChange={(e) => setQTemplate(e.target.value)}
                        placeholder={t("searchPlaceholder")}
                        className="w-full rounded-lg border border-line bg-surface py-1.5 pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft"
                      />
                    </label>
                  )}
                  {/* Un niveau plus facile (Philippe, 2026-11-02) : la séance de la
                      même condition, phase précédente, à partir de cette semaine.
                      « Plus difficile » retiré le 2026-11-06 (audit, on allège) :
                      « Passer en phase N » sur la fiche fait la même chose.
                      Formulaire à part (hors du formulaire « Enregistrer »). */}
                  {view === "exercises" && workout && easierWorkout && (
                    <form action={assignAction} className="flex items-center gap-1 max-sm:hidden">
                      <FormDone onDone={close} />
                      <input type="hidden" name="patient_id" value={patientId} />
                      {weekStartDate && <input type="hidden" name="week_start_date" value={weekStartDate} />}
                      <SubmitButton
                        name="workout_id"
                        value={easierWorkout.id}
                        title={easierWorkout.stageLabel ? t("easierTitleStage", { name: easierWorkout.name, stage: easierWorkout.stageLabel }) : t("easierTitle", { name: easierWorkout.name })}
                        className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink hover:bg-app-bg"
                      >
                        <ChevronDown className="h-3.5 w-3.5" strokeWidth={2.25} />
                        {t("easier")}
                      </SubmitButton>
                    </form>
                  )}
                  {view === "exercises" && workout && addableWorkouts.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        backToList();
                        setView("template");
                      }}
                      // Bleu plein foncé (Philippe, 2026-10-01 : « encore plus
                      // visible, dans un bleu plus foncé »).
                      className="inline-flex items-center gap-1.5 rounded-full bg-brand-dark px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand max-sm:hidden"
                    >
                      <Repeat className="h-4 w-4" strokeWidth={2} />
                      {t("change")}
                    </button>
                  )}
                  {view === "template" && workout && !picked && (
                    <button
                      type="button"
                      onClick={() => {
                        resetEdits();
                        setView("exercises");
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink hover:bg-app-bg max-sm:hidden"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" strokeWidth={2} />
                      {t("back")}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      // Téléphone, page « Ajouter un exercice » : retour à la
                      // séance (les ajouts sont gardés), pas fermeture de tout.
                      if (composing && phoneTab === "add" && isPhoneFormat()) setPhoneTab("current");
                      else close();
                    }}
                    aria-label={t("close")}
                    className="rounded-lg p-1.5 text-muted hover:bg-app-bg hover:text-ink max-sm:flex max-sm:h-9 max-sm:w-9 max-sm:items-center max-sm:justify-center max-sm:rounded-full max-sm:bg-app-bg max-sm:text-ink"
                  >
                    <X className="h-5 w-5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>

              {view === "exercises" && workout ? (
                <>
                  <form action={adjustAction} onSubmit={() => track("seance_ajustee_patient")} className="flex min-h-0 flex-1 flex-col">
                    <FormDone onDone={close} />
                    <input type="hidden" name="patient_id" value={patientId} />
                    <input type="hidden" name="workout_id" value={workout.id} />
                    {recId && <input type="hidden" name="rec_id" value={recId} />}
                    {changeHiddenInputs}

                    <SeanceComposer
                      title={t("current")}
                      hint={t("currentHint")}
                      exercises={workout.exercises}
                      stage={workout.stage}
                      removeIds={removeIds}
                      setRemoveIds={setRemoveIds}
                      addIds={addIds}
                      setAddIds={setAddIds}
                      addableExercises={addableExercises}
                      bodyParts={bodyParts}
                      patientEquipment={patientEquipment}
                      patientFirstName={patientFirstName}
                      phoneTab={phoneTab}
                      onDoseEdit={() => setDoseEdited(true)}
                      onInfo={setInfo}
                      recentIds={recentIds}
                      extra={
                        recommendations && recommendations.forWorkoutId === workout.id ? (
                          <RecommendedChanges
                            items={recommendations.items}
                            removeIds={removeIds}
                            addIds={addIds}
                            onSwap={(r, on) => {
                              setRemoveIds((s) => {
                                const n = new Set(s);
                                if (on) n.add(r.forId);
                                else n.delete(r.forId);
                                return n;
                              });
                              setAddIds((s) => {
                                const n = new Set(s);
                                if (on) n.add(r.alt.id);
                                else n.delete(r.alt.id);
                                return n;
                              });
                            }}
                          />
                        ) : null
                      }
                    />

                    {phoneAddFooter}
                    <div className={`border-t border-line px-6 py-3 max-sm:px-4 max-sm:pb-[calc(0.75rem+env(safe-area-inset-bottom))] max-sm:pt-2.5 ${phoneTab === "add" ? "max-sm:hidden" : ""}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 max-sm:w-full">
                          {!confirmRemove && phoneAddButton}
                          {/* Téléphone : « Changer de séance » descend ici (l'en-tête
                              ne garde que le titre et la croix). */}
                          {addableWorkouts.length > 0 && !confirmRemove && (
                            <button
                              type="button"
                              onClick={() => {
                                backToList();
                                setView("template");
                              }}
                              className="hidden flex-1 items-center justify-center gap-1 rounded-full bg-brand-dark px-2 py-2.5 text-[13px] font-semibold text-white shadow-sm max-sm:inline-flex"
                            >
                              <Repeat className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                              {t("change")}
                            </button>
                          )}
                          {recId ? (
                            confirmRemove ? (
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm text-ink">{t("removeConfirm", { name: patientFirstName })}</span>
                                {/* Lié par l'attribut `form` au formulaire de retrait
                                    rendu à côté : un <form> ne peut pas être imbriqué
                                    dans un autre <form>, sinon erreur d'hydratation. */}
                                <button type="submit" form={removeFormId} className="rounded-full bg-danger px-3 py-1.5 text-xs font-medium text-white hover:opacity-90">
                                  {t("yesRemove")}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmRemove(false)}
                                  className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink hover:bg-app-bg"
                                >
                                  {t("no")}
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmRemove(true)}
                                className="inline-flex items-center gap-1.5 rounded-full border border-danger/30 px-4 py-1.5 text-sm font-medium text-danger transition-colors hover:bg-danger-soft max-sm:hidden"
                              >
                                <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                                {t("remove")}
                              </button>
                            )
                          ) : (
                            <span />
                          )}
                          {workout.isPatientCopy && saveAsMineAction && noChanges && !confirmRemove && (
                            <button
                              type="submit"
                              form={saveFormId}
                              title={t("saveAsMineTitle")}
                              className="text-sm font-medium text-muted underline underline-offset-2 hover:text-brand max-sm:hidden"
                            >
                              {t("saveAsMine")}
                            </button>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 max-sm:w-full">
                          {changeCounters}
                          {/* Téléphone : « Retirer la séance » en petit bouton corbeille, à côté d'Enregistrer. */}
                          {recId && !confirmRemove && (
                            <button
                              type="button"
                              onClick={() => setConfirmRemove(true)}
                              aria-label={t("remove")}
                              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-danger/30 text-danger max-sm:flex"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                            </button>
                          )}
                          <button type="button" onClick={close} className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink hover:bg-app-bg max-sm:hidden">
                            {t("cancel")}
                          </button>
                          <SubmitButton
                            data-guide="save"
                            pendingText={t("saving")}
                            disabled={noChanges || wouldBeEmpty}
                            className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark disabled:opacity-50 max-sm:flex-1 max-sm:py-2.5"
                          >
                            <span className="max-sm:hidden">{t("saveChanges")}</span>
                            <span className="sm:hidden">{t("save")}</span>
                          </SubmitButton>
                        </div>
                      </div>
                    </div>
                  </form>
                  {workout.isPatientCopy && saveAsMineAction && (
                    <form id={saveFormId} action={saveAsMineAction} className="hidden">
                      <input type="hidden" name="template_id" value={workout.id} />
                    </form>
                  )}
                  {recId && (
                    <form id={removeFormId} action={removeAction} className="hidden">
                      <FormDone onDone={close} />
                      <input type="hidden" name="patient_id" value={patientId} />
                      <input type="hidden" name="rec_id" value={recId} />
                    </form>
                  )}
                </>
              ) : picked ? (
                // Séance ouverte avant de l'appliquer : on peut retirer /
                // ajouter des exercices et régler les doses POUR CE PATIENT,
                // la durée est sur la même ligne que « Appliquer ».
                <form
                  action={assignAction}
                  onSubmit={() => {
                    if (!noChanges) track("seance_ajustee_patient");
                  }}
                  className="flex min-h-0 flex-1 flex-col"
                >
                  <FormDone onDone={close} />
                  <input type="hidden" name="patient_id" value={patientId} />
                  <input type="hidden" name="workout_id" value={picked.id} />
                  {weekStartDate && <input type="hidden" name="week_start_date" value={weekStartDate} />}
                  {weekCount && <input type="hidden" name="week_count" value={weekCount} />}
                  {changeHiddenInputs}

                  <SeanceComposer
                    title={[picked.conditionName, picked.stage ? t("phase", { n: PHASE_NUMBER[picked.stage as Stage] ?? "" }) : null].filter(Boolean).join(" · ") || t("picked")}
                    hint={t("pickedHint", { name: patientFirstName })}
                    exercises={picked.exercises}
                    stage={picked.stage}
                    removeIds={removeIds}
                    setRemoveIds={setRemoveIds}
                    addIds={addIds}
                    setAddIds={setAddIds}
                    addableExercises={addableExercises}
                    bodyParts={bodyParts}
                    patientEquipment={patientEquipment}
                    patientFirstName={patientFirstName}
                    phoneTab={phoneTab}
                    onDoseEdit={() => setDoseEdited(true)}
                    onInfo={setInfo}
                    recentIds={recentIds}
                  />

                  {phoneAddFooter}
                  <div className={`space-y-2 border-t border-line px-6 py-3 max-sm:px-4 max-sm:pb-[calc(0.75rem+env(safe-area-inset-bottom))] max-sm:pt-2.5 ${phoneTab === "add" ? "max-sm:hidden" : ""}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <DurationPills value={weekCount} onChange={setWeekCount} summary={periodSummary} />
                      <div className="flex items-center gap-2 max-sm:w-full">
                        {changeCounters}
                        <button
                          type="button"
                          onClick={backToList}
                          className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink hover:bg-app-bg max-sm:hidden"
                        >
                          {t("back")}
                        </button>
                        {phoneAddButton}
                        <SubmitButton
                          pendingText={t("saving")}
                          data-guide="assign"
                          disabled={wouldBeEmpty}
                          className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-50 max-sm:flex-1 max-sm:py-2.5"
                        >
                          {t("apply")}
                        </SubmitButton>
                      </div>
                    </div>
                  </div>
                </form>
              ) : (
                // Liste des séances. Proposition 1 : par pathologie + phase,
                // présélectionnées pour ce patient. Toucher une séance la montre
                // en aperçu ; « Modifier » l'ouvre, « Appliquer » l'assigne
                // (WorkoutChooser, Philippe, 2026-12-29).
                <form action={assignAction} className="flex min-h-0 flex-1 flex-col">
                  <FormDone onDone={close} />
                  <input type="hidden" name="patient_id" value={patientId} />
                  {weekStartDate && <input type="hidden" name="week_start_date" value={weekStartDate} />}
                  {weekCount && <input type="hidden" name="week_count" value={weekCount} />}

                  {/* Téléphone : la recherche (dans l'en-tête sur ordinateur) passe ici. */}
                  {addableWorkouts.length > 3 && (
                    <label className={`relative mx-4 mt-3 block shrink-0 md:hidden ${phonePage === "list" ? "" : "max-sm:hidden"}`}>
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.75} />
                      <input
                        type="search"
                        value={qTemplate}
                        onChange={(e) => setQTemplate(e.target.value)}
                        // Entrée validerait le formulaire et appliquerait la séance.
                        onKeyDown={(e) => {
                          if (e.key === "Enter") e.preventDefault();
                        }}
                        placeholder={t("searchPlaceholder")}
                        className="h-10 w-full rounded-xl border border-line bg-surface pl-9 pr-3 text-base text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft"
                      />
                    </label>
                  )}
                  {addableWorkouts.length > 3 && (
                    <div className={`flex flex-wrap items-center gap-2 border-b border-line px-6 py-2 max-sm:hidden ${templateQuery ? "opacity-40" : ""}`}>
                      <div role="tablist" aria-label={t("sortAria")} className="flex shrink-0 rounded-full border border-line bg-app-bg p-0.5 text-xs font-semibold">
                        {(
                          [
                            ["pathology", t("byPathology")],
                            ["zone", t("byZone")],
                          ] as const
                        ).map(([mode, label]) => (
                          <button
                            key={mode}
                            type="button"
                            role="tab"
                            aria-selected={filterMode === mode}
                            onClick={() => {
                              setQTemplate("");
                              setFilterMode(mode);
                            }}
                            className={`rounded-full px-3 py-1 ${filterMode === mode ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"}`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                      {filterMode === "pathology" ? (
                        <>
                          <select
                            aria-label={t("pathologyAria")}
                            value={conditionFilter ?? ""}
                            onChange={(e) => {
                              setQTemplate("");
                              setConditionFilter(e.target.value || null);
                              setStageFilter(null);
                            }}
                            className="min-w-0 max-w-xs flex-1 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft max-sm:max-w-none"
                          >
                            {conditionOptions.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.name}
                                {c.id === patientConditionId ? ` (${patientFirstName})` : ""}
                              </option>
                            ))}
                          </select>
                          <div className="flex shrink-0 items-center gap-1 max-sm:w-full max-sm:overflow-x-auto max-sm:[scrollbar-width:none]">
                            <button
                              type="button"
                              aria-pressed={stageFilter === null}
                              onClick={() => setStageFilter(null)}
                              className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium ${stageFilter === null ? "border-brand bg-brand-soft text-brand" : "border-line bg-surface text-ink hover:bg-app-bg"}`}
                            >
                              {t("allStages")}
                            </button>
                            {STAGE_ORDER.map((s) => {
                              const count = stageCounts.get(s) ?? 0;
                              const active = stageFilter === s;
                              return (
                                <button
                                  key={s}
                                  type="button"
                                  aria-pressed={active}
                                  disabled={count === 0}
                                  title={s === patientStage ? t("sessionCountDeclared", { count, name: patientFirstName }) : t("sessionCount", { count })}
                                  onClick={() => setStageFilter(s)}
                                  className={`relative shrink-0 rounded-full border px-3 py-1 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-40 ${
                                    active ? "border-brand bg-brand-soft text-brand" : "border-line bg-surface text-ink hover:bg-app-bg"
                                  }`}
                                >
                                  {t("phase", { n: PHASE_NUMBER[s] })}
                                  {s === patientStage && <span aria-hidden className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-ok" />}
                                </button>
                              );
                            })}
                          </div>
                        </>
                      ) : (
                        // Une case par zone, toutes de même largeur sur une seule
                        // ligne ; sur téléphone, la ligne défile.
                        <div
                          style={{ gridTemplateColumns: `repeat(${workoutZones.length}, minmax(0, 1fr))` }}
                          className="flex min-w-0 flex-1 basis-full gap-1.5 overflow-x-auto max-sm:-mx-4 max-sm:gap-2 max-sm:px-4 max-sm:[scrollbar-width:none] md:grid md:overflow-visible"
                        >
                          {workoutZones.map((bp) => {
                            const active = !templateQuery && bp.id === templateBodyPartId;
                            const count = workoutCountByBodyPart.get(bp.id) ?? 0;
                            return (
                              <button
                                key={bp.id}
                                type="button"
                                title={t("sessionCount", { count })}
                                onClick={() => {
                                  setQTemplate("");
                                  setTemplateBodyPartId(bp.id);
                                }}
                                className={`flex shrink-0 items-center gap-1.5 rounded-xl border px-1.5 py-1 text-left text-[11px] font-medium leading-tight transition-colors max-sm:w-[5.5rem] max-sm:flex-col max-sm:gap-1 max-sm:rounded-2xl max-sm:py-2 max-sm:text-center max-sm:text-xs md:min-w-0 ${
                                  active ? "border-brand bg-brand-soft text-brand" : "border-line bg-surface text-ink hover:bg-app-bg"
                                }`}
                              >
                                <BodyPartIllustration slug={bp.slug} className="h-7 w-7 shrink-0 max-sm:h-11 max-sm:w-11" active={active} />
                                <span className="line-clamp-2 whitespace-nowrap max-sm:whitespace-normal md:whitespace-normal">{bp.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                  {/* Téléphone, première page : la zone du corps, en grandes cases. */}
                  {phonePage === "zone" && (
                    <ul className="grid min-h-0 flex-1 auto-rows-min grid-cols-2 gap-3 overflow-y-auto p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:hidden">
                      {workoutZones.map((bp) => (
                          <li key={bp.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setQTemplate("");
                                setFilterMode("zone");
                                setTemplateBodyPartId(bp.id);
                                setPreviewId(null);
                                setPhoneStep("list");
                              }}
                              className="flex h-full w-full flex-col items-center gap-1 rounded-2xl border border-line bg-surface px-2 py-3 text-center active:bg-brand-soft"
                            >
                              <BodyPartIllustration slug={bp.slug} className="h-14 w-14 shrink-0" active={false} />
                              <span className="text-sm font-semibold leading-tight text-ink">{bp.label}</span>
                              <span className="text-xs text-muted">{t("sessionCount", { count: workoutCountByBodyPart.get(bp.id) ?? 0 })}</span>
                            </button>
                          </li>
                        ))}
                    </ul>
                  )}
                  <div className={`flex min-h-0 flex-1 flex-col ${phonePage === "zone" ? "max-sm:hidden" : ""}`}>
                  {filteredWorkouts.length === 0 ? (
                    <p className="min-h-0 flex-1 px-6 py-4 text-sm text-muted max-sm:px-4">
                      {addableWorkouts.length === 0 ? t("noneAvailable") : templateQuery ? t("noMatch", { query: qTemplate }) : t("nothingHere")}
                    </p>
                  ) : (
                    <WorkoutChooser
                      workouts={filteredWorkouts}
                      // En-tête de groupe : la phase en mode pathologie, la pathologie sinon.
                      groupOf={(w) => (filterMode === "pathology" && !templateQuery ? (w.stageLabel ?? t("noPhase")) : (w.conditionName ?? t("noCondition")))}
                      selectedId={previewId}
                      onSelect={(id) => {
                        setPreviewId(id);
                        setPhoneStep("session");
                      }}
                      phoneSession={phonePage === "session"}
                      onEdit={pick}
                      onInfo={setInfo}
                      patientEquipment={patientEquipment}
                      patientFirstName={patientFirstName}
                      durations={<DurationPills value={weekCount} onChange={setWeekCount} summary={periodSummary} />}
                    />
                  )}
                  </div>
                </form>
              )}
            </div>
          </div>,
          document.body,
        )}
      {info && <ExerciseInfoModal exercise={info} onClose={() => setInfo(null)} />}
    </>
  );
}
