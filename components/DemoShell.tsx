"use client";

// =============================================================================
// DemoShell — enveloppe de la démo publique (/demo/kine, /demo/patient).
//
// Philippe, 2026-10-16 (retour d'un premier lecteur : « j'aime bien pouvoir
// essayer l'app dans le navigateur ») : les vrais écrans de l'appli, remplis
// de données fictives (ceux de /prototypes), deviennent navigables sans
// compte. Cette enveloppe :
//  - garde le visiteur DANS la démo : un lien vers /dashboard/… ou /patient/…
//    est réécrit vers l'écran de démo correspondant ; un écran qui n'existe pas
//    en démo affiche un petit message au lieu d'envoyer vers la connexion ;
//  - bloque tout envoi de formulaire (rien n'est jamais enregistré) avec un
//    message ; la première fois de la visite, c'est une fenêtre qui propose de
//    créer son compte (Philippe, 2026-12-28, components/DemoSignupInvite.tsx) ;
//  - après quelques écrans, si le guide est fermé, montre une petite carte avec
//    la même offre, une seule fois ;
//  - affiche un guide (Philippe, 2026-10-17 : « faciliter davantage
//    l'utilisation de la démo ») : les écrans à visiter dans l'ordre, chacun
//    cliquable, l'écran en cours en évidence, plus « passer côté kiné /
//    patient » et « quitter ». Replié en pastille ;
//  - lance à l'arrivée la visite « un bouton à la fois » (Philippe,
//    2026-12-29, components/DemoGuide.tsx) ; ce que le visiteur assigne ou
//    ajuste apparaît alors vraiment sur la fiche (lib/demo/programme.ts).
// Aucune donnée réelle, aucune requête vers la base.
// =============================================================================

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeftRight, Check, ListChecks, LogOut, Pointer, UserPlus, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { prefetchFull } from "@/lib/navigation/prefetchFull";
import { DEMO_INTENT_KEY, isDemoIntent } from "@/lib/signup/demoIntent";
import { applyDemoForm } from "@/lib/demo/programme";
import { guideClick, guideServerState, guideState, guideSubmit, startGuide, subscribeGuide } from "@/lib/demo/guide";
import DemoGuide from "@/components/DemoGuide";
import { track } from "@/lib/analytics/track";
import { firstMonthFreeActive } from "@/lib/billing/patientPlans";
import { DemoHrefContext, DemoModeContext } from "@/components/DemoContext";
import { DEMO_SIGNUP_HREF, DemoSignupCard, DemoSignupDialog, useDemoOffer, type InviteTopic } from "@/components/DemoSignupInvite";

type Side = "kine" | "patient";

/** Nombre d'écrans différents ouverts avant de montrer la carte d'invitation. */
const SCREENS_BEFORE_CARD = 3;

/** Titre de l'invitation selon l'écran où le visiteur vient d'agir. */
function inviteTopic(side: Side, ecran: string): InviteTopic {
  if (side === "patient") return "patientSide";
  if (ecran === "seances" || ecran === "editeur") return "seance";
  if (ecran === "patients" || ecran === "fiche" || ecran === "nouveau") return "patient";
  if (ecran === "exercices" || ecran === "contributeurs") return "exercice";
  if (ecran === "messages" || ecran === "conversation") return "message";
  if (ecran === "revenus") return "revenus";
  return "visite";
}

// Mémoire de la visite (onglet). Stockage indisponible : l'invitation peut
// revenir après un changement d'espace, sans gravité.
const visit = {
  get(key: string): string | null {
    try {
      return sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      sessionStorage.setItem(key, value);
    } catch {
      /* stockage indisponible */
    }
  },
};
/** Vide, puis « 1 » (carte montrée), puis « action » (fenêtre montrée : plus rien ensuite). */
const INVITED = "demo-invitation-vue";
const SCREENS = "demo-ecrans-vus";

// Parcours conseillé, dans l'ordre. `ecran` = paramètre de /demo/<side>.
// Titre et phrase d'aide : demo.shell.tour.<side>.<ecran>.title / .hint.
const TOUR: Record<Side, string[]> = {
  kine: ["accueil", "patients", "fiche", "revenus", "seances", "exercices", "messages"],
  // Ancienne étape « La séance du jour » : la page /patient/seance-du-jour
  // n'existe plus, le parcours montre la vraie séance guidée (Philippe,
  // 2026-11-06 : audit, on allège).
  patient: ["accueil", "seance", "progres", "messages", "suivi"],
};

/** Écran de démo kiné correspondant à une adresse de l'appli, ou null. Garde
 *  ce qui a été choisi (patient, filtre, séance) : sans ça, cliquer sur un
 *  autre patient rouvrait toujours la même conversation (Philippe, 2026-10-27). */
function kineScreen(url: URL): string | null {
  const p = url.pathname.replace(/\/$/, "");
  const q = (key: string) => {
    const v = url.searchParams.get(key);
    return v ? `&${key}=${encodeURIComponent(v)}` : "";
  };
  if (p === "/dashboard") return "accueil";
  if (p === "/dashboard/patients") return `patients${q("filtre")}`;
  if (p === "/dashboard/patients/new") return "nouveau";
  if (p.startsWith("/dashboard/patients/")) return `fiche&patient=${encodeURIComponent(p.split("/")[3])}`;
  if (p === "/dashboard/messages") return url.searchParams.get("patient") ? `conversation${q("patient")}` : "messages";
  if (p === "/dashboard/informations") return "informations";
  if (p === "/dashboard/facturation") return "revenus";
  if (p === "/dashboard/seances") return url.searchParams.get("nouvelle") === "1" ? "seances&nouvelle=1" : "seances";
  if (p.startsWith("/dashboard/seances/")) return `editeur&seance=${encodeURIComponent(p.split("/")[3])}`;
  if (p === "/dashboard/exercises") return "exercices";
  if (p === "/dashboard/exercises/contributeurs") return "contributeurs";
  return null;
}

/** Écran de démo patient correspondant à une adresse de l'appli, ou null. */
function patientScreen(url: URL): string | null {
  const p = url.pathname.replace(/\/$/, "");
  const exact: Record<string, string> = {
    "/patient": "accueil",
    "/patient/programme": "programme",
    "/patient/progres": "progres",
    "/patient/messages": "messages",
    "/patient/compte": "compte",
    "/patient/suivi": "suivi",
    "/patient/compte/informations": "informations",
    "/patient/compte/changer-offre": "compte",
    "/patient/historique": "historique",
    "/patient/abonnement": "suivi",
    "/patient/onboarding": "onboarding",
  };
  if (exact[p]) return exact[p];
  if (p.startsWith("/patient/historique/")) return "historique-detail";
  if (/^\/patient\/[^/]+\/seance$/.test(p)) return "seance";
  return null;
}

/** Adresse de démo pour une adresse de l'appli, ou null si l'écran n'existe pas en démo. */
function demoHref(url: URL): string | null {
  const kine = url.pathname.startsWith("/dashboard") ? kineScreen(url) : null;
  if (kine) return `/demo/kine?ecran=${kine}`;
  const patient = url.pathname.startsWith("/patient") ? patientScreen(url) : null;
  // Détail d'une séance ouvert depuis la frise de l'accueil : le retour dit « Accueil », comme dans l'appli.
  const depuis = patient === "historique-detail" && url.searchParams.get("depuis") === "accueil" ? "&depuis=accueil" : "";
  return patient ? `/demo/patient?ecran=${patient}${depuis}` : null;
}

// « Dans un iframe ? » ne change jamais pendant la visite : rien à écouter.
const noSubscribe = () => () => {};

const mapHref = (href: string) => {
  if (typeof window === "undefined") return href;
  return demoHref(new URL(href, window.location.href)) ?? href;
};

export default function DemoShell({ side, children }: { side: Side; children: React.ReactNode }) {
  const t = useTranslations("demo.shell");
  const tGuide = useTranslations("demo.guide");
  const router = useRouter();
  const current = useSearchParams().get("ecran") ?? "accueil";
  useEffect(() => {
    // « integre » : dans le petit téléphone de l'accueil, pas une vraie visite.
    track("demo_ouverte", { espace: side, integre: window.self !== window.top });
  }, [side]);
  const [toast, setToast] = useState<string | null>(() => t("toastIntro"));
  // Liste des écrans : seulement à la demande (pastille Guide). À l'arrivée,
  // c'est la visite « un bouton à la fois » qui commence (DemoGuide).
  const [menuOpen, setMenuOpen] = useState(false);
  const guide = useSyncExternalStore(subscribeGuide, () => guideState(side), guideServerState);
  const guiding = guide.status === "on" || guide.status === "end";
  // Démo affichée DANS le téléphone de l'accueil (iframe, components/
  // KinePhonePreview.tsx, Philippe 2026-10-26 : « que la démo se fasse DANS
  // l'appli ») : pas de pastille Guide (trop petit), et aucun lien ne sort
  // de la démo.
  const embedded = useSyncExternalStore(
    noSubscribe,
    () => window.self !== window.top,
    () => false,
  );
  const offer = useDemoOffer();
  const [dialog, setDialog] = useState<InviteTopic | null>(null);
  const [card, setCard] = useState(false);
  const screen = useRef(current);
  useEffect(() => {
    screen.current = current;
  }, [current]);

  // La visite commence d'elle-même à l'accueil de la démo ; un lien direct vers
  // un autre écran (articles) laisse le visiteur où il voulait aller.
  useEffect(() => {
    if (window.self !== window.top || screen.current !== "accueil") return;
    if (guideState(side).status === "new") startGuide(side);
  }, [side]);

  // Carte d'invitation : au 3e écran différent, un court instant après son
  // arrivée. Pendant la visite guidée ou liste ouverte : rien.
  useEffect(() => {
    if (window.self !== window.top) return;
    const seen = new Set((visit.get(SCREENS) ?? "").split(",").filter(Boolean));
    seen.add(`${side}-${current}`);
    visit.set(SCREENS, [...seen].join(","));
    if (menuOpen || guiding || seen.size < SCREENS_BEFORE_CARD || visit.get(INVITED)) return;
    const wait = window.setTimeout(() => {
      if (visit.get(INVITED)) return;
      visit.set(INVITED, "1");
      setCard(true);
      track("demo_invitation", { espace: side, forme: "carte", suite: "affichee" });
    }, 1500);
    return () => window.clearTimeout(wait);
  }, [side, current, menuOpen, guiding]);

  const steps = TOUR[side].map((ecran) => ({
    ecran,
    title: t(`tour.${side}.${ecran}.title`),
    // Offre de lancement (2026-12-07) : phrase d'aide « accès gratuit » quand elle existe.
    hint: firstMonthFreeActive() && t.has(`tour.${side}.${ecran}.hintPilot`) ? t(`tour.${side}.${ecran}.hintPilot`) : t(`tour.${side}.${ecran}.hint`),
  }));
  const stepIndex = steps.findIndex((s) => s.ecran === current);
  const timer = useRef<number | null>(null);

  const show = (message: string) => {
    setToast(message);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    timer.current = window.setTimeout(() => setToast(null), 3800);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    // Phase de capture sur window : on passe AVANT React et Next.js, qui
    // sinon suivraient le lien ou enverraient le formulaire.
    const onClick = (e: MouseEvent) => {
      guideClick(side, e.target as Element | null);
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      // « Quitter la démo » (SignOutOrExitDemo) : on laisse partir vers l'accueil.
      if (a.hasAttribute("data-demo-exit")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const inApp = url.pathname.startsWith("/dashboard") || url.pathname.startsWith("/patient");
      if (!inApp) {
        if (window.self !== window.top && !url.pathname.startsWith("/demo")) {
          e.preventDefault();
          e.stopImmediatePropagation();
          show(t("unavailable"));
        }
        return;
      }
      e.preventDefault();
      e.stopImmediatePropagation();
      const target = demoHref(url);
      if (target) router.push(target);
      else show(t("unavailable"));
    };
    const onSubmit = (e: SubmitEvent) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      // Assigner, ajuster ou retirer une séance : le programme fictif change
      // vraiment à l'écran, et la fenêtre se referme (lib/demo/programme.ts).
      const change = applyDemoForm(e.target as HTMLFormElement, e.submitter);
      if (change) window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      if (guideSubmit(side, change, e.target as HTMLFormElement)) return;
      // Entrée dans un champ de recherche : ce n'est pas une action à garder.
      const searching = (document.activeElement as HTMLInputElement | null)?.type === "search";
      if (searching || visit.get(INVITED) === "action") return show(t("nothingSaved"));
      visit.set(INVITED, "action");
      setCard(false);
      setToast(null);
      setDialog(inviteTopic(side, screen.current));
      track("demo_invitation", { espace: side, forme: "fenetre", suite: "affichee" });
    };
    window.addEventListener("click", onClick, true);
    window.addEventListener("submit", onSubmit, true);
    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("submit", onSubmit, true);
    };
  }, [router, side, t]);

  // Écrans de la démo préparés d'avance (vitesse, 2026-12-13) : ceux de la
  // visite guidée une fois la page au calme, les autres dès que le doigt ou la
  // souris arrive sur leur lien. Les données sont fictives.
  useEffect(() => {
    const idle = window.setTimeout(() => {
      // Dans le petit téléphone de l'accueil : seulement au toucher, pour ne
      // pas télécharger toute la démo à qui ne fait que passer.
      if (window.self !== window.top) return;
      for (const ecran of TOUR[side]) prefetchFull(router, `/demo/${side}?ecran=${ecran}`);
    }, 1500);
    const onIntent = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      const target = url.origin === window.location.origin ? demoHref(url) : null;
      if (target) prefetchFull(router, target);
    };
    window.addEventListener("pointerover", onIntent, { passive: true });
    window.addEventListener("touchstart", onIntent, { passive: true });
    return () => {
      window.clearTimeout(idle);
      window.removeEventListener("pointerover", onIntent);
      window.removeEventListener("touchstart", onIntent);
    };
  }, [router, side]);

  const other: Side = side === "kine" ? "patient" : "kine";

  return (
    <DemoHrefContext.Provider value={mapHref}>
      <DemoModeContext.Provider value={true}>{children}</DemoModeContext.Provider>

      {/* Pastille « Démo » : en bas à droite, au-dessus de la barre d'onglets
          sur téléphone, pour ne rien masquer de l'en-tête. Cachée quand une
          fenêtre est ouverte : elle couvrait « Créer la séance » (2026-12-28). */}
      <div className={`fixed bottom-4 right-4 z-[70] max-sm:bottom-[calc(5.75rem+env(safe-area-inset-bottom))] max-sm:right-3 [body:has([aria-modal=true])_&]:hidden ${embedded || guide.status === "end" ? "hidden" : ""}`}>
        {menuOpen && (
          <div className="mb-2 max-h-[calc(100dvh-5.5rem)] w-72 [@media(min-width:640px)_and_(max-height:650px)]:w-80 overflow-y-auto rounded-2xl bg-surface text-sm shadow-xl ring-1 ring-line max-sm:w-[calc(100vw-1.5rem)]">
            <div className="flex items-start justify-between gap-2 border-b border-line px-4 py-3">
              <div>
                <p className="font-semibold text-ink">{t("guideTitle")}</p>
                <p className="mt-0.5 text-xs leading-snug text-muted">
                  {t("guideSubtitle", { side })}
                </p>
              </div>
              <button type="button" onClick={() => setMenuOpen(false)} aria-label={t("collapseGuide")} className="rounded-full p-1 text-muted hover:bg-app-bg hover:text-ink">
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
            <div className="px-4 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  startGuide(side);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300"
              >
                <Pointer className="h-4 w-4" strokeWidth={2} />
                {tGuide(guide.status === "off" ? "resume" : "start")}
              </button>
            </div>
            <ol className="py-1">
              {steps.map((st, i) => {
                const here = st.ecran === current;
                const done = stepIndex > i;
                return (
                  <li key={st.ecran}>
                    <Link
                      href={`/demo/${side}?ecran=${st.ecran}`}
                      aria-current={here ? "step" : undefined}
                      className={`flex gap-3 px-4 py-2 transition-colors [@media(max-height:650px)]:py-1 ${here ? "bg-brand-soft" : "hover:bg-app-bg"}`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                          here ? "bg-brand text-white" : done ? "bg-ok-soft text-ok" : "bg-app-bg text-muted"
                        }`}
                      >
                        {done ? <Check className="h-3 w-3" strokeWidth={3} /> : i + 1}
                      </span>
                      <span className="min-w-0">
                        <span className={`block font-medium ${here ? "text-brand" : "text-ink"}`}>{st.title}</span>
                        <span className="block text-xs leading-snug text-muted [@media(max-height:650px)]:hidden">{st.hint}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
            {/* L'offre, à chaque étape ; le bouton est juste en dessous du guide. */}
            <p className="px-4 pb-3 text-xs leading-snug text-muted [@media(max-height:650px)]:pb-2">{offer}</p>
            {/* Fin de la visite : l'étape suivante, c'est créer son compte. */}
            {stepIndex === steps.length - 1 && (
              <div className="px-4 pb-3">
                <Link
                  href={DEMO_SIGNUP_HREF}
                  rel="nofollow"
                  prefetch
                  onClick={() => track("demo_inscription", { espace: side, depuis: "fin_visite" })}
                  className="flex w-full items-center justify-center rounded-full bg-brand py-2 text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  {t("signup")}
                </Link>
              </div>
            )}
            {stepIndex >= 0 && stepIndex < steps.length - 1 && (
              <div className="px-4 pb-3">
                <Link
                  href={`/demo/${side}?ecran=${steps[stepIndex + 1].ecran}`}
                  className="flex w-full items-center justify-center rounded-full bg-brand py-2 text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  {t("nextScreen", { title: steps[stepIndex + 1].title })}
                </Link>
              </div>
            )}
            <div className="border-t border-line">
              <Link
                href={`/demo/${other}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 font-medium text-ink hover:bg-app-bg [@media(max-height:650px)]:py-1.5"
              >
                <ArrowLeftRight className="h-4 w-4 text-brand" strokeWidth={1.75} />
                {t("seeOtherSide", { side: other })}
              </Link>
              <Link href="/" className="flex items-center gap-2.5 px-4 py-2.5 font-medium text-ink hover:bg-app-bg [@media(max-height:650px)]:py-1.5">
                <LogOut className="h-4 w-4 text-muted" strokeWidth={1.75} />
                {t("exit")}
              </Link>
            </div>
          </div>
        )}
        {card && !menuOpen && !guiding && current !== "conversation" && (
          <DemoSignupCard
            side={side}
            onSignup={() => track("demo_inscription", { espace: side, depuis: "carte" })}
            onClose={() => {
              setCard(false);
              track("demo_invitation", { espace: side, forme: "carte", suite: "fermee" });
            }}
          />
        )}
        {/* « Créer mon compte gratuit » toujours visible (audit du 2026-12-22 :
            13 visiteurs de la démo, aucun n'est allé jusqu'à l'inscription —
            rien n'y menait). Sur téléphone, le guide se réduit à « Guide ». */}
        <div className="flex items-center justify-end gap-2">
          <Link
            href={DEMO_SIGNUP_HREF}
            rel="nofollow"
            prefetch
            onClick={() => track("demo_inscription", { espace: side, depuis: "pastille" })}
            className={`flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-3.5 py-2 text-xs font-semibold text-white shadow-lg hover:bg-brand-dark ${current === "conversation" || guide.status === "on" ? "max-sm:hidden" : card && !menuOpen ? "hidden" : ""}`}
          >
            <UserPlus className="h-3.5 w-3.5" strokeWidth={2} />
            {t("signup")}
          </Link>
          <button
            type="button"
            hidden={guide.status === "on"}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t("closeGuide") : t("guideButton", { side })}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink [&[hidden]]:hidden px-3.5 py-2 text-xs font-semibold text-white shadow-lg"
          >
            {menuOpen ? <X className="h-3.5 w-3.5" strokeWidth={2} /> : <ListChecks className="h-3.5 w-3.5" strokeWidth={2} />}
            <span className="sm:hidden">{t("guideShort")}</span>
            <span className="max-sm:hidden">{menuOpen ? t("closeGuide") : t("guideButton", { side })}</span>
          </button>
        </div>
      </div>

      {!embedded && !dialog && <DemoGuide side={side} state={guide} />}

      {dialog && (
        <DemoSignupDialog
          topic={dialog}
          embedded={embedded}
          onSignup={() => {
            // Après l'inscription, il arrive sur le même écran (lib/signup/demoIntent.ts).
            if (isDemoIntent(dialog)) visit.set(DEMO_INTENT_KEY, dialog);
            track("demo_inscription", { espace: side, depuis: "fenetre" });
          }}
          onClose={() => {
            setDialog(null);
            track("demo_invitation", { espace: side, forme: "fenetre", suite: "fermee" });
          }}
        />
      )}

      {toast && (
        <div
          role="status"
          className="fixed left-1/2 top-[calc(1rem+env(safe-area-inset-top))] z-[70] w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-center text-xs font-medium text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </DemoHrefContext.Provider>
  );
}
