"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { ArrowRight, CalendarDays, Check, Home, MessageCircle, Settings, TrendingUp, Play, CheckCircle2 } from "lucide-react";
import { LogoLockup } from "@/components/Logo";
import ExerciseIllustration from "@/components/ExerciseIllustration";
import { EXERCISE_ILLUSTRATION_MAP } from "@/lib/exercise/illustrationMap";
import { EIGHT_FRAME_SLUGS } from "@/lib/exercise/illustrationFrames";
import MountainScene from "@/components/MountainScene";
import WavingHand from "@/components/WavingHand";

// Démo « quelqu'un utilise l'appli » du téléphone de la landing (PhoneMockup,
// et PhoneShowcase). Refaite le 2026-10-07 (Philippe : « le téléphone des
// démos devrait montrer ce qui est vraiment sur l'application — dashboard,
// cliquer sur Voir mon programme, débuter mon programme ») : chaque écran
// reprend, en miniature, le VRAI écran patient sur téléphone —
//   0 Accueil        (components/PatientHomeView.tsx)
//   1 Mon programme  (app/patient/programme/ProgrammeView.tsx)
//   2 Séance guidée  (components/WorkoutSession.tsx — sans barre d'onglets)
// Si ces écrans changent, mettre cette démo à jour avec eux.
export type Screen = 0 | 1 | 2;
export type Step = {
  screen: Screen;
  duration: number;
  title: string;
  /** Le bouton principal de l'écran est « touché » (ondulation sur le bouton). */
  tap?: boolean;
  /** Séance : la vidéo de l'exercice est en lecture. */
  playing?: boolean;
};

export const STEPS: Step[] = [
  { screen: 0, duration: 1600, title: "Son programme de la semaine, en un coup d'œil." },
  { screen: 0, duration: 650, title: "Son programme de la semaine, en un coup d'œil.", tap: true },
  { screen: 1, duration: 1700, title: "Les exercices choisis par son kiné." },
  { screen: 1, duration: 650, title: "Les exercices choisis par son kiné.", tap: true },
  // Séance : la vidéo de démonstration démarre au toucher, puis joue — et la
  // démo s'arrête là avant de reboucler (Philippe, 2026-10-07 : « dashboard -
  // voir mon programme - commencer la séance et après la vidéo qui jouera,
  // et on s'arrête là »).
  { screen: 2, duration: 1100, title: "Un exercice à la fois, en vidéo." },
  { screen: 2, duration: 600, title: "Un exercice à la fois, en vidéo.", tap: true },
  { screen: 2, duration: 7500, title: "Un exercice à la fois, en vidéo.", playing: true },
];

// Respect prefers-reduced-motion: freeze on the first frame instead of
// looping an animation the visitor asked not to see.
// useSyncExternalStore : la façon prévue par React de suivre une valeur du
// navigateur (false côté serveur, pour un premier rendu identique).
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

// Drives the step index forward on a timer while `active`, looping forever.
// Paused (frozen on step 0) when inactive or reduced motion is requested.
export function usePhoneDemo(active: boolean) {
  const [stepIndex, setStepIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!active || reducedMotion) return;
    const timer = setTimeout(() => {
      setStepIndex((i) => (i + 1) % STEPS.length);
    }, STEPS[stepIndex].duration);
    return () => clearTimeout(timer);
  }, [active, stepIndex, reducedMotion]);

  return { step: STEPS[reducedMotion ? 0 : stepIndex], stepIndex, reducedMotion };
}

/** Barre d'onglets du vrai téléphone patient (PatientNav) — absente pendant
 *  la séance guidée, comme dans l'appli. « Mon programme » reste sous Accueil. */
export function DemoTabBar({ screen }: { screen: Screen }) {
  const t = useTranslations("demo.phone");
  if (screen >= 2) return null;
  const tabs = [
    { icon: Home, label: t("tabHome"), active: true },
    { icon: TrendingUp, label: t("tabProgress") },
    { icon: MessageCircle, label: t("tabMessages"), dot: true },
    { icon: Settings, label: t("tabSettings") },
  ];
  return (
    <div className="absolute inset-x-0 bottom-0 flex border-t border-slate-100 bg-white/95 pb-2 pt-1.5 backdrop-blur">
      {tabs.map((tab) => (
        <span key={tab.label} className={`relative flex flex-1 flex-col items-center gap-0.5 text-[8px] ${tab.active ? "font-semibold text-blue-600" : "font-medium text-slate-400"}`}>
          <tab.icon className="h-3.5 w-3.5" strokeWidth={tab.active ? 2.2 : 1.7} />
          {tab.label}
          {tab.dot && <span className="absolute right-[26%] top-0 h-1.5 w-1.5 rounded-full bg-red-500" />}
        </span>
      ))}
    </div>
  );
}

// Ondulation « doigt » posée sur le bouton touché.
function Tap({ on }: { on: boolean }) {
  return (
    <AnimatePresence>
      {on && (
        <motion.span
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: [0, 0.45, 0], scale: 1.5 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400"
        />
      )}
    </AnimatePresence>
  );
}

// The cross-fading screen content. Sized to sit inside the phone chrome
// (PhoneMockup / PhoneShowcase), below the status bar.
export function PhoneDemoBody({ step, reducedMotion }: { step: Step; stepIndex?: number; reducedMotion: boolean }) {
  const tap = !!step.tap && !reducedMotion;
  // Charge à l'avance les dessins de « Mon programme » : sinon ils ne
  // commencent à charger qu'à l'apparition de l'écran et les cases restent
  // blanches un instant (vu par Philippe, 2026-10-31).
  useEffect(() => {
    for (const { name } of PROGRAMME) {
      const slug = EXERCISE_ILLUSTRATION_MAP[name];
      if (!slug) continue;
      const files = EIGHT_FRAME_SLUGS.has(slug) ? [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `anim-${n}`) : ["frame-1", "frame-2", "frame-3"];
      for (const file of files) new Image().src = `/exercise-illustrations/${slug}/${file}.svg`;
    }
  }, []);
  return (
    <div className="relative h-[calc(540px-32px)]">
      <AnimatePresence mode="wait">
        <motion.div
          key={step.screen}
          initial={{ opacity: 0, x: step.screen === 0 ? 0 : 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 overflow-hidden bg-[#f4f7fc]"
        >
          {step.screen === 0 && <HomeScreen tap={tap} />}
          {step.screen === 1 && <ProgrammeScreen tap={tap} />}
          {step.screen === 2 && <SessionScreen tap={tap} playing={!!step.playing || reducedMotion} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function AppTopBar() {
  return (
    <div className="flex items-center justify-between px-3.5 pt-2.5">
      <LogoLockup height={17} />
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-[8px] font-semibold text-blue-600">LM</span>
    </div>
  );
}

const CARD = "rounded-xl bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_6px_20px_rgba(15,23,42,0.05)]";

export function HomeScreen({ tap }: { tap: boolean }) {
  const t = useTranslations("demo.phone");
  return (
    <>
      <AppTopBar />
      <div className="px-3.5">
        {/* Même Accueil que l'appli téléphone (PatientHomeView) : salutation
            sur une ligne, carte « Mon programme » (montagne à gauche), puis la
            frise « Mon programme, semaine par semaine ». */}
        <p className="mt-2.5 flex items-baseline gap-1.5 text-[14px] font-semibold text-slate-900">
          <span className="flex items-center gap-1">
            {t("hello", { name: "Léa" })} <WavingHand className="h-4 w-4" />
          </span>
          <span className="text-[8px] font-normal text-slate-500">{t("homeDate")}</span>
        </p>

        <div className="relative mt-2 overflow-hidden rounded-[18px] bg-gradient-to-r from-[#155dfc] to-[#1447c9] px-3 pb-3 pt-2.5 shadow-lg shadow-blue-600/25">
          <MountainScene variant="goal" progress={1 / 3} className="pointer-events-none absolute -bottom-0.5 left-0 h-12 w-[4.5rem] text-white/90" />
          <div className="relative pl-14">
            <p className="text-[7.5px] font-semibold uppercase tracking-wide text-white/75">{t("week", { n: 5 })}</p>
            <p className="mt-0.5 text-[10.5px] font-semibold leading-tight text-white">{t("workoutName")}</p>
            <p className="mt-0.5 text-[8px] text-white/85">{t("workoutSubtitle")}</p>
            <div className="mt-1.5 flex items-center gap-1.5">
              <div className="flex flex-1 gap-1">
                <span className="h-1 flex-1 rounded-full bg-white" />
                <span className="h-1 flex-1 rounded-full bg-white/25" />
                <span className="h-1 flex-1 rounded-full bg-white/25" />
              </div>
              <span className="text-[7.5px] font-semibold text-white">{t("sessionsCount")}</span>
            </div>
            <span
              className="relative mt-2 flex items-center justify-center gap-1 overflow-hidden whitespace-nowrap rounded-full bg-white py-1.5 text-[10px] font-semibold text-blue-600 transition-transform duration-150"
              style={{ transform: tap ? "scale(0.95)" : "scale(1)" }}
            >
              {t("seeProgramme")} <ArrowRight className="h-3 w-3 shrink-0" strokeWidth={2.2} />
              <Tap on={tap} />
            </span>
          </div>
        </div>

        {/* La frise, sans titre au-dessus (Philippe, 2026-10-07 : « la frise
            parle d'elle-même ») : semaine en cours en vert, « Vous êtes ici ». */}
        <div className="relative mt-8 flex">
          <span className="absolute -top-4 left-[30%] -translate-x-1/2 rounded-full bg-blue-600 px-1.5 py-px text-[7px] font-semibold text-white">{t("youAreHere")}</span>
          <div
            className="flex h-[150px] w-[64%] shrink-0 flex-col items-center justify-center gap-1 bg-emerald-50 text-emerald-600 shadow-sm"
            style={{ clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%)", borderRadius: 14 }}
          >
            <span className="flex items-center gap-1 text-[14px] font-semibold">
              {t("week", { n: 5 })} <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
            <span className="text-[8px] opacity-90">{t("weekRange")}</span>
            <span className="mt-1 text-[8px] font-medium">{t("sessionsDone")}</span>
            <span className="mt-1.5 flex gap-0.5">
              {t("dayLetters").split("").map((d, i) => (
                <span key={i} className={`flex h-3.5 w-3.5 items-center justify-center rounded-full text-[6px] font-semibold ${i === 0 ? "bg-emerald-500 text-white" : "border border-emerald-300 bg-white/60"}`}>
                  {d}
                </span>
              ))}
            </span>
          </div>
          <div
            className="-ml-2.5 flex h-[150px] flex-1 flex-col items-center justify-center gap-1 bg-white pl-3 text-slate-400 shadow-sm"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%, 12px 50%)", borderRadius: 14 }}
          >
            <span className="text-[14px] font-semibold">{t("weekShort")}</span>
            <span className="text-[8px]">{t("nextWeekStart")}</span>
          </div>
        </div>
      </div>
    </>
  );
}

// Les dessins bleus (Philippe, 2026-10-31 : garder les illustrations ici, la
// vidéo de Jules se voit en grand sur l'écran suivant). Le 1er exercice est
// celui de l'écran de séance.
// `name` : nom de la banque (sert à trouver le dessin) ; `label` : clé du
// nom affiché (demo.phone.exercises.<label>).
const PROGRAMME = [
  { name: "Pallof Press", label: "pallof" },
  { name: "Glute Bridge", label: "bridge" },
  { name: "Postural Core Bracing", label: "coreBracing" },
  { name: "Quadruped Scapular Stability", label: "quadruped" },
];

export function ProgrammeScreen({ tap }: { tap: boolean }) {
  const t = useTranslations("demo.phone");
  const c = 2 * Math.PI * 15;
  return (
    <>
      <AppTopBar />
      <div className="px-3.5">
        <div className="mt-2.5 flex items-center justify-between">
          <p className="text-[15px] font-semibold text-slate-900">{t("myProgramme")}</p>
          <span className="flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[8px] font-medium text-slate-700">
            <CalendarDays className="h-2.5 w-2.5 text-blue-600" strokeWidth={2} /> {t("week", { n: 5 })}
          </span>
        </div>

        <div className={`${CARD} mt-2.5 p-2.5`}>
          <div className="flex items-center gap-2.5">
            <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0 -rotate-90">
              <circle cx="18" cy="18" r="15" fill="none" stroke="#eaf1ff" strokeWidth="4" />
              <circle cx="18" cy="18" r="15" fill="none" stroke="#155dfc" strokeWidth="4" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (2 / 3)} />
            </svg>
            <div className="min-w-0">
              <span className="inline-flex rounded-full bg-blue-600/15 px-1.5 py-px text-[6.5px] font-semibold uppercase tracking-wide text-blue-600">
                {t("currentSession")}
              </span>
              <p className="mt-0.5 truncate text-[10.5px] font-semibold leading-tight text-slate-900">{t("workoutNameShort")}</p>
              <p className="text-[8px] text-slate-500">{t("thisWeek")}</p>
            </div>
          </div>

          <p className="mt-2.5 text-[8.5px] font-semibold text-slate-900">
            {t("yourExercises")} <span className="font-normal text-slate-500">· 4</span>
          </p>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            {PROGRAMME.map((ex) => (
              <div key={ex.name} className="flex flex-col items-center gap-1 rounded-lg bg-[#f5f7fb] p-1.5">
                <ExerciseIllustration name={ex.name} animate className="h-14 w-full rounded-md bg-white text-blue-600" />
                <span className="text-[8px] font-medium text-slate-700">{t(`exercises.${ex.label}`)}</span>
              </div>
            ))}
          </div>

          <span
            className="relative mt-2.5 flex items-center justify-center gap-1 overflow-hidden rounded-full bg-blue-600 py-2 text-[10px] font-semibold text-white shadow-sm transition-transform duration-150"
            style={{ transform: tap ? "scale(0.95)" : "scale(1)" }}
          >
            {t("startSession")} <ArrowRight className="h-3 w-3" strokeWidth={2.2} />
            <Tap on={tap} />
          </span>
        </div>
      </div>
    </>
  );
}

function SessionVideo({ playing }: { playing: boolean }) {
  const t = useTranslations("demo.phone");
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // « Réduire les animations » : on garde l'image fixe.
    if (playing && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.currentTime = 0;
      v.play().catch(() => {});
    } else v.pause();
  }, [playing]);
  return (
    <video
      ref={ref}
      src="/videos-demo/tel-pallof.mp4"
      poster="/videos-demo/tel-pallof.jpg"
      muted
      playsInline
      preload="none"
      aria-label={t("videoLabel", { name: t("exercises.pallof") })}
      className="h-full w-full object-cover"
    />
  );
}

function SessionHeader() {
  const t = useTranslations("demo.phone");
  return (
    <div className="flex items-center gap-2 px-3.5 pt-3">
      <span className="text-[8.5px] text-slate-400">{t("quit")}</span>
      <div className="flex flex-1 gap-1">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`h-1 flex-1 rounded-full ${i === 0 ? "bg-blue-200" : "bg-slate-200"}`} />
        ))}
      </div>
      <span className="text-[8px] font-medium text-slate-400">1/4</span>
    </div>
  );
}

export function SessionScreen({ tap, playing }: { tap: boolean; playing: boolean }) {
  const t = useTranslations("demo.phone");
  return (
    <>
      <SessionHeader />
      <div className={`${CARD} mx-3.5 mt-3 p-3`}>
        <p className="text-[7.5px] font-medium uppercase tracking-wide text-blue-600">{t("exerciseN", { n: 1 })}</p>
        <p className="font-display mt-0.5 text-[15px] font-semibold text-slate-900">{t("exercises.pallof")}</p>
        {/* La vidéo de démonstration de Jules, en grand (Philippe, 2026-10-31) :
            Pallof press, choisi par Philippe (2026-11-01) : salle lumineuse, joli
            fond, filmé à la verticale, donc il remplit une case haute sans être recadré. Bouton lecture centré, puis lecture avec sa barre. */}
        <div className="relative mt-2 flex h-[270px] items-center justify-center overflow-hidden rounded-xl bg-slate-100">
          <SessionVideo playing={playing} />
          {!playing && (
            <span
              className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-blue-600 shadow-lg shadow-blue-600/30 transition-transform duration-150"
              style={{ transform: `translate(-50%, -50%) scale(${tap ? 0.88 : 1})` }}
            >
              <Play className="ml-0.5 h-4 w-4 fill-white text-white" strokeWidth={0} />
              <Tap on={tap} />
            </span>
          )}
          {playing && (
            <span className="absolute inset-x-2 bottom-1.5 h-1 overflow-hidden rounded-full bg-blue-100">
              <motion.span
                className="block h-full rounded-full bg-blue-600"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 7.5, ease: "linear" }}
              />
            </span>
          )}
        </div>
        <p className="mt-2.5 text-[8.5px] leading-relaxed text-slate-600">
          {t("pallofInstructions")}
        </p>
        <p className="mt-2 inline-flex rounded-full bg-blue-50 px-2 py-0.5 text-[8px] font-medium text-blue-700">{t("setsReps")}</p>
        <span className="mt-3 flex items-center justify-center gap-1 rounded-lg bg-blue-600 py-2.5 text-[10.5px] font-semibold text-white">
          <Check className="h-3.5 w-3.5" strokeWidth={2} /> {t("doneExercise")}
        </span>
      </div>
    </>
  );
}
