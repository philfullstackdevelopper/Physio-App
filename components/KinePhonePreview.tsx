// Accueil de la landing, section « Lundi matin, 8 h », sur téléphone
// uniquement (Philippe, 2026-10-26 : « mets la page récapitulative que l'on
// voit quand on est sur téléphone […] dans un vrai téléphone », puis « pouvoir
// cliquer dessus pour le tester […] que la démo se fasse DANS l'appli », puis
// « le format du téléphone est à améliorer »).
//
// Le téléphone contient la vraie démo kiné (/demo/kine : vrais écrans,
// données fictives, rien n'est enregistré), chargée dans un iframe à la taille
// d'un vrai téléphone (360 × 740, sa mise en page téléphone), réduite pour que
// le titre de la section et le téléphone tiennent ensemble dans l'écran.
// DemoShell sait qu'il est dans l'accueil et retire sa pastille Guide.
// La démo n'est chargée qu'à l'approche du téléphone (le `loading="lazy"` du
// navigateur ne se déclenchait pas toujours), après un premier geste du
// visiteur ou quand le téléphone est à l'écran (vitesse, 2026-12-15).
"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Wifi, BatteryFull, Signal } from "lucide-react";

const SCREEN_W = 360; // écran simulé : proportions d'un vrai téléphone
const SCREEN_H = 740;
const STATUS_H = 28; // barre d'état (heure, réseau, batterie), avant réduction
// Taille (Philippe, 2026-10-28 : « l'écran pourrait être plus grand ») : le
// téléphone prend toute la largeur disponible, dans la limite de la hauteur de
// l'écran, au lieu de rester à 80 % pour faire tenir le titre de la section
// avec lui. Le titre défile simplement au-dessus.
// Encore plus grand (Philippe, 2026-10-28, « on pourrait le faire plus grand ») :
// le téléphone sort des marges de la page (presque bord à bord) et prend toute
// la hauteur de l'écran barres du navigateur cachées ; l'en-tête du site et la
// phrase d'aide ne sont plus comptés (ils défilent autour).
// Place gardée : cadre du téléphone + 8 px de chaque côté (largeur) ; 24 px
// de marge (hauteur).
const AROUND_W = 32;
const AROUND_H = 24;
const MIN_SCALE = 0.62;
const MAX_SCALE = 1.05;

export default function KinePhonePreview() {
  const t = useTranslations("demo.kinePreview");
  // Hauteur STABLE de l'écran (2026-10-28, Philippe : « la taille du téléphone
  // change quand on défile vers le haut ou le bas ») : sur téléphone, la barre
  // d'adresse se cache et réapparaît en défilant, ce qui change
  // window.innerHeight à chaque fois. On mesure donc la grande hauteur
  // d'écran (100lvh, barres du navigateur cachées), qui ne bouge pas en
  // défilant, et on ne recalcule que si la LARGEUR change (rotation).
  const probeRef = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState({ w: 375, h: 812 });
  useEffect(() => {
    let lastW = -1;
    const measure = () => {
      const w = window.innerWidth;
      if (w === lastW) return; // barre d'adresse qui bouge : on ignore
      lastW = w;
      setViewport({ w, h: probeRef.current?.offsetHeight || window.innerHeight });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const fitW = (viewport.w - AROUND_W) / SCREEN_W;
  const fitH = (viewport.h - AROUND_H) / (SCREEN_H + STATUS_H);
  const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Math.min(fitW, fitH)));

  const boxRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  // La démo (toute une page de l'appli) ne se charge qu'une fois la page
  // d'accueil elle-même chargée : avant, elle partait en même temps et
  // ralentissait l'affichage de l'accueil sur téléphone (audit vitesse du
  // 2026-11-25). Même rendu, quelques instants plus tard.
  const [pageLoaded, setPageLoaded] = useState(false);
  useEffect(() => {
    // Un minuteur (même déjà chargée) : pas de mise à jour d'état directement
    // dans l'effet.
    let id: number | undefined;
    const onLoad = () => {
      id = window.setTimeout(() => setPageLoaded(true), 0);
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(id);
    };
  }, []);
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    // Vitesse (2026-12-15) : la démo est une page entière de l'appli. Elle
    // part dès le premier geste du visiteur (défilement, toucher) ou quand le
    // téléphone entre vraiment à l'écran, plus pendant le chargement de
    // l'accueil. La marge de 800 px reste : elle est prête avant d'arriver.
    // Sur ordinateur ce bloc est masqué (sm:hidden) : rien à charger.
    let moved = false;
    let close = false;
    const check = () => {
      if (el.offsetParent !== null && (moved || close)) {
        setNear(true);
        stop();
      }
    };
    const onMove = () => {
      moved = true;
      check();
    };
    const io = new IntersectionObserver(
      (entries) => {
        close = entries.some((e) => e.isIntersecting);
        check();
      },
      { rootMargin: "800px 0px" },
    );
    const onScreen = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) onMove();
    });
    const events = ["scroll", "touchstart", "pointerdown", "keydown"] as const;
    function stop() {
      io.disconnect();
      onScreen.disconnect();
      events.forEach((e) => window.removeEventListener(e, onMove));
    }
    io.observe(el);
    onScreen.observe(el);
    events.forEach((e) => window.addEventListener(e, onMove, { passive: true, once: true }));
    return stop;
  }, []);

  return (
    // -mx-6 : sort des marges de la page (px-6) pour aller presque bord à bord.
    <div ref={boxRef} className="-mx-6">
      {/* Sonde invisible : hauteur d'écran stable (100lvh), voir plus haut. */}
      <div ref={probeRef} aria-hidden className="pointer-events-none invisible fixed left-0 top-0 h-lvh w-0" />
      <div className="relative mx-auto w-fit rounded-[2.6rem] border-[5px] border-slate-900 bg-slate-900 p-[3px] shadow-2xl shadow-blue-900/15">
        <span aria-hidden className="absolute -left-[7px] top-24 h-8 w-1 rounded-l-full bg-slate-900" />
        <span aria-hidden className="absolute -left-[7px] top-36 h-12 w-1 rounded-l-full bg-slate-900" />
        <span aria-hidden className="absolute -right-[7px] top-32 h-16 w-1 rounded-r-full bg-slate-900" />
        <div
          className="relative overflow-hidden rounded-[2.2rem] bg-[#f4f7fc]"
          style={{ width: SCREEN_W * scale, height: (SCREEN_H + STATUS_H) * scale + 4 }}
        >
          {/* Barre d'état + encoche, comme sur un vrai téléphone. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-[8%] text-[11px] font-semibold text-slate-900"
            style={{ height: STATUS_H * scale + 4 }}
          >
            <span>8:00</span>
            <span className="h-[18px] w-[30%] rounded-full bg-slate-900" />
            <span className="flex items-center gap-1">
              <Signal className="h-3 w-3" strokeWidth={2.5} />
              <Wifi className="h-3 w-3" strokeWidth={2.5} />
              <BatteryFull className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
          </div>
          <iframe
            src={near && pageLoaded ? "/demo/kine" : undefined}
            title={t("iframeTitle")}
            className="absolute left-0 origin-top-left border-0"
            style={{ top: STATUS_H * scale + 4, width: SCREEN_W, height: SCREEN_H, transform: `scale(${scale})` }}
          />
        </div>
      </div>
      <p className="mt-2.5 text-center text-sm font-medium text-slate-500">
        {t("hint")}
      </p>
    </div>
  );
}
