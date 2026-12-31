"use client";

// « Choisir une séance » : la liste à gauche, l'aperçu de la séance à droite
// (idée 2 retenue par Philippe, 2026-12-29). Toucher une séance montre tout de
// suite ses exercices en mouvement, sa durée, son rythme et son matériel. Sur
// téléphone, une chose à la fois (Philippe, 2026-12-30) : la liste, puis la
// séance touchée seule sur sa page (`phoneSession`). Une seule barre du bas,
// donc un seul bouton « Appliquer », pour les deux formats.
import SubmitButton from "@/components/SubmitButton";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { CalendarDays, ChevronRight, Clock, Dumbbell, Info } from "lucide-react";
import ExerciseIllustration from "@/components/ExerciseIllustration";
import type { AddableWorkout } from "@/components/AdjustWorkoutModal";
import { equipmentListLabel, missingEquipment } from "@/lib/exercise/equipment";
import { PHASE_NUMBER, type Stage } from "@/lib/exercise/phasePlan";

const press = "transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] motion-reduce:active:scale-100";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/** Le petit (i) d'une carte d'exercice : ouvre sa vidéo et ses consignes
 *  (Philippe, 2026-11-01). Posé À CÔTÉ du bouton de la carte (un bouton ne
 *  peut pas en contenir un autre), en haut à droite. */
export function InfoButton({ name, onOpen }: { name: string; onOpen: () => void }) {
  const t = useTranslations("exercise.adjust");
  return (
    <button
      type="button"
      data-guide="info"
      onClick={onOpen}
      aria-label={t("seeDemoAria", { name })}
      title={t("seeDemo")}
      className="absolute right-1 top-1 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-surface/80 text-muted transition-colors hover:bg-brand-soft hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
    >
      <Info className="h-4 w-4" strokeWidth={1.75} />
    </button>
  );
}

/** Pastille orange « il lui manque : … » — seulement si le patient n'a pas le
 *  matériel qu'exige l'exercice (Philippe, 2026-10-12). Un signal, pas un blocage. */
export function MissingEquipmentPill({ required, owned, firstName }: { required?: string[] | null; owned: string[] | null; firstName: string }) {
  const t = useTranslations("exercise.adjust");
  const tExEquipment = useTranslations("exercise.exerciseEquipment");
  const missing = missingEquipment(required, owned);
  if (missing.length === 0) return null;
  const label = equipmentListLabel(missing, tExEquipment);
  return (
    <span
      title={t("missingTitle", { name: firstName, list: label })}
      className="max-w-full shrink-0 truncate rounded-full bg-warn-soft px-1.5 py-0.5 text-[10px] font-medium text-warn no-underline"
    >
      {label}
    </span>
  );
}

function Facts({ workout }: { workout: AddableWorkout }) {
  const t = useTranslations("exercise.adjust");
  const tEquipment = useTranslations("exercise.exerciseEquipment");
  const equipment = equipmentListLabel([...new Set(workout.exercises.flatMap((e) => e.equipment ?? []))], tEquipment);
  const facts = [
    workout.durationMinutes != null && { icon: Clock, text: t("minutes", { count: workout.durationMinutes }) },
    workout.timesPerWeek != null && { icon: CalendarDays, text: t("timesPerWeek", { count: workout.timesPerWeek }) },
    workout.exercises.length > 0 && { icon: Dumbbell, text: equipment || t("noEquipment") },
  ].filter((f) => !!f);
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted">
      {facts.map(({ icon: Icon, text }) => (
        <li key={text} className="flex items-center gap-1.5">
          <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          {text}
        </li>
      ))}
    </ul>
  );
}

/** Le mouvement de l'exercice. Tant que toutes ses images ne sont pas arrivées
 *  (connexion lente), son dessin fixe, chargé en premier, tient la place :
 *  jamais de case vide. */
function Drawing({ name }: { name: string }) {
  const [ready, setReady] = useState(false);
  const box = useRef<HTMLDivElement | null>(null);
  const check = useCallback(() => {
    const images = [...(box.current?.querySelectorAll("img") ?? [])];
    if (images.length > 0 && images.every((img) => img.complete)) setReady(true);
  }, []);
  const mount = useCallback(
    (el: HTMLDivElement | null) => {
      box.current = el;
      if (el) check();
    },
    [check],
  );
  return (
    <div className="relative min-h-0 w-full flex-1 max-sm:h-24 max-sm:flex-none">
      {!ready && <ExerciseIllustration name={name} eager animate={false} className="!absolute inset-0 text-brand" />}
      <div ref={mount} onLoadCapture={check} onErrorCapture={check} className={ready ? "" : "invisible"}>
        <ExerciseIllustration name={name} eager className="!absolute inset-0 text-brand" />
      </div>
    </div>
  );
}

// Nombre de colonnes de l'aperçu sur ordinateur : une seule rangée jusqu'à 5
// exercices, sinon des rangées égales.
const COLUMNS: Record<number, string> = { 4: "sm:grid-cols-4", 5: "sm:grid-cols-3 lg:grid-cols-5", 7: "sm:grid-cols-4", 8: "sm:grid-cols-4" };

function Preview({
  workout,
  patientEquipment,
  patientFirstName,
  onInfo,
}: {
  workout: AddableWorkout;
  patientEquipment: string[] | null;
  patientFirstName: string;
  onInfo: (exercise: { id: string; name: string }) => void;
}) {
  const t = useTranslations("exercise.adjust");
  const { exercises } = workout;
  if (exercises.length === 0) return <p className="text-sm text-muted">{t("emptySession")}</p>;
  return (
    <ol
      className={`grid min-h-0 flex-1 grid-cols-2 gap-3 sm:auto-rows-[minmax(9.5rem,1fr)] sm:overflow-y-auto ${COLUMNS[exercises.length] ?? "sm:grid-cols-3"}`}
    >
      {exercises.map((ex) => (
        <li key={ex.id} className="relative flex min-h-0 flex-col items-center rounded-2xl bg-brand-soft/60 p-3 text-center">
          <InfoButton name={ex.name} onOpen={() => onInfo({ id: ex.id, name: ex.name })} />
          <Drawing key={ex.name} name={ex.name} />
          <span className="mt-2 line-clamp-2 min-h-[2.5em] shrink-0 text-[13px] font-medium leading-tight text-ink">{ex.name}</span>
          {ex.swappedFrom && (
            <span title={t("swappedTitle", { name: patientFirstName, from: ex.swappedFrom })} className="line-clamp-2 shrink-0 text-[11px] leading-tight text-muted">
              {t("swappedFrom", { from: ex.swappedFrom })}
            </span>
          )}
          <MissingEquipmentPill required={ex.equipment} owned={patientEquipment} firstName={patientFirstName} />
        </li>
      ))}
    </ol>
  );
}

export default function WorkoutChooser({
  workouts: unsorted,
  groupOf,
  selectedId,
  onSelect,
  onEdit,
  onInfo,
  patientEquipment,
  patientFirstName,
  durations,
  phoneSession,
}: {
  workouts: AddableWorkout[];
  groupOf: (w: AddableWorkout) => string;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onEdit: (id: string) => void;
  onInfo: (exercise: { id: string; name: string }) => void;
  patientEquipment: string[] | null;
  patientFirstName: string;
  durations: ReactNode;
  /** Téléphone : la séance choisie est ouverte (sinon, la liste seule). */
  phoneSession: boolean;
}) {
  const t = useTranslations("exercise.adjust");
  const comma = useLocale() === "ja" ? "、" : ", ";
  // Chaque sous-catégorie une seule fois : ses séances se suivent toujours.
  const byGroup = new Map<string, AddableWorkout[]>();
  for (const w of unsorted) byGroup.set(groupOf(w), [...(byGroup.get(groupOf(w)) ?? []), w]);
  const workouts = [...byGroup.values()].flat();
  // Une séance écartée par un filtre laisse la place à la première de la liste.
  const selected = workouts.find((w) => w.id === selectedId) ?? workouts[0];
  const grouped = byGroup.size > 1;
  const preview = { patientEquipment, patientFirstName, onInfo };

  return (
    <div className="grid min-h-0 flex-1 grid-cols-[300px_minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto] max-lg:grid-cols-[230px_minmax(0,1fr)] max-sm:flex max-sm:flex-col">
      <ul className={`row-span-2 min-h-0 overflow-y-auto border-r border-line p-3 max-sm:flex-1 max-sm:border-0 max-sm:pb-[calc(0.75rem+env(safe-area-inset-bottom))] ${phoneSession ? "max-sm:hidden" : ""}`}>
        {workouts.map((w, i) => {
          const on = w.id === selected.id;
          const line = [
            w.stage && PHASE_NUMBER[w.stage as Stage] ? t("phase", { n: PHASE_NUMBER[w.stage as Stage] }) : null,
            w.exercises.length > 0 ? t("exerciseCount", { count: w.exercises.length }) : null,
            w.durationMinutes != null ? t("minutes", { count: w.durationMinutes }) : null,
          ].filter(Boolean);
          return (
            <li key={w.id}>
              {grouped && (i === 0 || groupOf(workouts[i - 1]) !== groupOf(w)) && (
                // Téléphone : bandeau bleu bien visible (Philippe, 2026-12-31 :
                // les sous-catégories se remarquaient à peine).
                <p
                  className={`px-3 pb-1 text-[13px] font-medium text-muted max-sm:mb-1 max-sm:flex max-sm:items-center max-sm:justify-between max-sm:gap-3 max-sm:rounded-xl max-sm:bg-brand-soft max-sm:py-2.5 max-sm:text-base max-sm:font-bold max-sm:leading-tight max-sm:text-brand-dark ${i === 0 ? "" : "pt-3 max-sm:mt-4"}`}
                >
                  {groupOf(w)}
                  <span className="hidden shrink-0 text-[13px] font-semibold text-brand max-sm:inline">
                    {t("sessionCount", { count: byGroup.get(groupOf(w))?.length ?? 0 })}
                  </span>
                </p>
              )}
              <button
                type="button"
                data-guide="workout"
                aria-pressed={on}
                onClick={() => onSelect(w.id)}
                className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left max-sm:py-3 ${press} ${focus} ${on ? "bg-brand text-white max-sm:bg-transparent max-sm:text-ink" : "text-ink hover:bg-app-bg"}`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold leading-snug">{w.name}</span>
                  <span className={`block text-[13px] ${on ? "text-white/85 max-sm:text-muted" : "text-muted"}`}>{line.join(comma)}</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted sm:hidden" strokeWidth={1.75} aria-hidden />
              </button>
            </li>
          );
        })}
      </ul>

      <section aria-live="polite" className={`flex min-h-0 flex-col px-6 pt-4 max-sm:flex-1 max-sm:overflow-y-auto max-sm:px-4 ${phoneSession ? "" : "max-sm:hidden"}`}>
        <div key={selected.id} className="chooser-swap flex min-h-0 flex-1 flex-col gap-3 max-sm:flex-none max-sm:pb-4">
          <div className="flex shrink-0 flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-xl font-semibold tracking-tight text-ink max-sm:hidden">{selected.name}</h3>
            <Facts workout={selected} />
          </div>
          <Preview workout={selected} {...preview} />
        </div>
      </section>

      <div className={`flex items-center gap-3 px-6 py-3 max-lg:flex-wrap max-sm:border-t max-sm:border-line max-sm:px-4 max-sm:pb-[calc(0.75rem+env(safe-area-inset-bottom))] ${phoneSession ? "" : "max-sm:hidden"}`}>
        <div className="min-w-0 flex-1 max-lg:basis-full">{durations}</div>
        <button
          type="button"
          title={t("pickTitle")}
          onClick={() => onEdit(selected.id)}
          className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium text-ink hover:bg-app-bg max-lg:ml-auto max-sm:ml-0 max-sm:border max-sm:border-line ${press} ${focus}`}
        >
          {t("edit")}
        </button>
        <SubmitButton
          name="workout_id"
          value={selected.id}
          data-guide="assign"
          className={`shrink-0 rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark max-sm:flex-1 ${press} ${focus}`}
        >
          {t("apply")}
        </SubmitButton>
      </div>
    </div>
  );
}
