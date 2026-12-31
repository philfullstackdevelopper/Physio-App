"use client";

// La pathologie du patient, choisie en deux temps (Philippe, 2026-12-31 : une
// liste déroulante de 50 noms était difficile à remplir) : la zone du corps,
// puis la pathologie, puis « Enregistrer ». Sur ordinateur les deux colonnes
// sont côte à côte ; sur téléphone, une page à la fois. La recherche traverse
// toutes les zones. Remplacer une pathologie retire les séances recommandées
// (assignCondition) : c'est écrit au-dessus du bouton avant de valider.
//
// <dialog> natif : reste DANS le menu « Gérer » (un clic dedans ne le ferme
// pas) tout en s'affichant par-dessus tout, avec le focus gardé à l'intérieur.
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import BodyPartIllustration from "@/components/BodyPartIllustration";
import SubmitButton from "@/components/SubmitButton";

export type PickerCondition = { id: string; name: string; area: string | null };
export type PickerArea = { slug: string; label: string };

const OTHER = "autre";
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export default function ConditionPicker({
  patientId,
  patientName,
  currentConditionId,
  conditions,
  areas,
  suggestedArea = null,
  action,
}: {
  patientId: string;
  patientName: string;
  currentConditionId: string | null;
  conditions: PickerCondition[];
  areas: PickerArea[];
  /** Zone déclarée par le patient : ouverte d'office sur ordinateur, signalée partout. */
  suggestedArea?: string | null;
  action: (formData: FormData) => Promise<void>;
}) {
  const t = useTranslations("exercise.conditionSelect");
  const [open, setOpen] = useState(false);
  const current = conditions.find((c) => c.id === currentConditionId) ?? null;

  return (
    <>
      {current && <p className="mb-2 text-sm font-semibold text-ink">{current.name}</p>}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${focus} ${
          current ? "border border-line text-ink hover:bg-app-bg" : "bg-brand text-white hover:bg-brand-dark"
        }`}
      >
        {current ? t("change") : t("choose")}
        {!current && <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden />}
      </button>
      {open && (
        <PickerDialog
          {...{ patientId, patientName, current, conditions, areas, suggestedArea, action }}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

function PickerDialog({
  patientId,
  patientName,
  current,
  conditions,
  areas,
  suggestedArea,
  action,
  onClose,
}: {
  patientId: string;
  patientName: string;
  current: PickerCondition | null;
  conditions: PickerCondition[];
  areas: PickerArea[];
  suggestedArea: string | null;
  action: (formData: FormData) => Promise<void>;
  onClose: () => void;
}) {
  const t = useTranslations("exercise.conditionSelect");
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const groups = useMemo(() => {
    const known = new Set(areas.map((a) => a.slug));
    const of = (c: PickerCondition) => (c.area && known.has(c.area) ? c.area : OTHER);
    return [...areas, { slug: OTHER, label: t("other") }]
      .map((a) => ({ ...a, items: conditions.filter((c) => of(c) === a.slug) }))
      .filter((a) => a.items.length > 0);
  }, [areas, conditions, t]);

  const groupOf = (id: string | null) => groups.find((g) => g.items.some((c) => c.id === id)) ?? null;
  const suggested = groups.find((g) => g.slug === suggestedArea) ?? null;
  const [areaSlug, setAreaSlug] = useState((groupOf(current?.id ?? null) ?? suggested ?? groups[0])?.slug ?? OTHER);
  // Téléphone : la page affichée.
  const [step, setStep] = useState<"area" | "list">("area");
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string | null>(current?.id ?? null);

  const q = fold(query.trim());
  const area = groups.find((g) => g.slug === areaSlug) ?? groups[0];
  const shown = q ? groups.flatMap((g) => g.items).filter((c) => fold(c.name).includes(q)) : (area?.items ?? []);
  const showList = step === "list" || !!q;
  const choice = conditions.find((c) => c.id === picked && c.id !== current?.id) ?? null;

  const openArea = (slug: string) => {
    setAreaSlug(slug);
    setQuery("");
    setStep("list");
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="condition-picker-title"
      onClose={onClose}
      onKeyDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto h-[min(35rem,90dvh)] w-full max-w-3xl overflow-hidden rounded-3xl bg-surface p-0 text-left text-ink shadow-2xl backdrop:bg-ink/45 max-sm:h-dvh max-sm:max-h-none max-sm:max-w-none max-sm:rounded-none"
    >
      <form
        action={async (formData) => {
          try {
            await action(formData);
          } finally {
            onClose();
          }
        }}
        className="relative flex h-full flex-col max-sm:pt-[env(safe-area-inset-top)]"
      >
        <input type="hidden" name="patient_id" value={patientId} />
        <input type="hidden" name="condition_id" value={choice?.id ?? ""} />

        <div className="flex shrink-0 items-center gap-3 px-6 pt-4 max-sm:gap-1 max-sm:px-4 max-sm:pt-3">
          {showList && (
            <button
              type="button"
              aria-label={t("back")}
              onClick={() => {
                setQuery("");
                setStep("area");
              }}
              className={`-ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full sm:hidden ${focus}`}
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} />
            </button>
          )}
          <h2 id="condition-picker-title" className="min-w-0 flex-1 text-lg font-semibold leading-tight sm:pr-64">
            <span className="max-sm:hidden">{t("title", { name: patientName })}</span>
            <span className="sm:hidden">{showList ? (q ? t("results") : area?.label) : t("title", { name: patientName })}</span>
          </h2>
          <button type="button" onClick={onClose} aria-label={t("close")} className={`-mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted hover:bg-app-bg hover:text-ink ${focus}`}>
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        <label className="relative block shrink-0 max-sm:mx-4 max-sm:mt-2 sm:absolute sm:right-16 sm:top-4 sm:w-60">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.75} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") e.preventDefault();
            }}
            aria-label={t("search")}
            placeholder={t("search")}
            className="w-full rounded-full border border-line bg-surface py-2.5 pl-10 pr-4 text-base outline-none placeholder:text-muted focus:border-brand sm:text-sm"
          />
        </label>

        <div className="mt-3 flex min-h-0 flex-1 border-t border-line">
          {/* Les zones du corps. */}
          <ul
            className={`min-h-0 w-64 shrink-0 overflow-y-auto border-r border-line px-3 py-1.5 max-sm:grid max-sm:w-full max-sm:auto-rows-fr max-sm:grid-cols-2 max-sm:gap-2.5 max-sm:border-0 max-sm:p-4 max-sm:pb-[calc(1rem+env(safe-area-inset-bottom))] ${showList ? "max-sm:hidden" : ""}`}
          >
            {groups.map((g) => {
              const on = !q && g.slug === area?.slug;
              return (
                <li key={g.slug}>
                  <button
                    type="button"
                    aria-current={on || undefined}
                    onClick={() => openArea(g.slug)}
                    className={`flex h-full w-full items-center gap-3 rounded-xl px-3 py-1 text-left transition-colors max-sm:min-h-20 max-sm:flex-col max-sm:justify-center max-sm:gap-1 max-sm:rounded-2xl max-sm:border max-sm:border-line max-sm:bg-surface max-sm:px-2 max-sm:py-2 max-sm:text-center max-sm:text-ink active:bg-brand-soft ${focus} ${
                      on ? "bg-brand-soft text-brand-dark" : "hover:bg-app-bg"
                    }`}
                  >
                    <BodyPartIllustration slug={g.slug} className="h-8 w-8 shrink-0 max-sm:h-12 max-sm:w-12" />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-tight">{g.label}</span>
                      <span className={`block text-xs ${g.slug === suggested?.slug ? "font-medium text-brand" : "text-muted"}`}>
                        {g.slug === suggested?.slug ? t("declared", { name: patientName }) : t("count", { count: g.items.length })}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Les pathologies de la zone (ou les résultats de la recherche). */}
          <ul className={`min-h-0 flex-1 overflow-y-auto p-3 sm:grid sm:auto-rows-min sm:grid-cols-2 sm:gap-1 max-sm:space-y-2 max-sm:p-4 ${showList ? "" : "max-sm:hidden"}`}>
            {shown.map((c) => {
              const on = c.id === picked;
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setPicked(c.id)}
                    className={`flex min-h-11 w-full items-center gap-3 rounded-xl border px-4 py-2 text-left text-[15px] sm:px-3 sm:text-sm font-medium leading-tight transition-colors ${focus} ${
                      on ? "border-brand bg-brand-soft text-brand-dark" : "border-transparent hover:bg-app-bg max-sm:border-line"
                    }`}
                  >
                    <span className="min-w-0 flex-1">
                      {c.name}
                      {q && <span className="block text-xs font-normal text-muted">{groupOf(c.id)?.label}</span>}
                    </span>
                    <span aria-hidden className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${on ? "border-brand bg-brand text-white" : "border-line"}`}>
                      {on && <Check className="h-3 w-3" strokeWidth={3} />}
                    </span>
                  </button>
                </li>
              );
            })}
            {shown.length === 0 && <li className="px-4 py-3 text-sm text-muted">{t("noMatch", { query: query.trim() })}</li>}
          </ul>
        </div>

        <div className={`flex shrink-0 items-center gap-4 border-t border-line px-6 py-3 max-sm:flex-col max-sm:items-stretch max-sm:gap-2 max-sm:px-4 max-sm:pb-[calc(0.75rem+env(safe-area-inset-bottom))] ${showList ? "" : "max-sm:hidden"}`}>
          <p aria-live="polite" className="min-w-0 flex-1 text-sm text-muted">
            {choice ? (
              <>
                <span className="font-semibold text-ink">{choice.name}</span>
                {current && <span className="block text-xs text-danger">{t("willClear")}</span>}
              </>
            ) : (
              t("pick")
            )}
          </p>
          <SubmitButton disabled={!choice} className={`rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark ${focus}`}>
            {t("save")}
          </SubmitButton>
        </div>
      </form>
    </dialog>
  );
}
