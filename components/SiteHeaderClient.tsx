"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { localizedHref } from "@/lib/i18n/localizedPaths";
import { LogOut } from "lucide-react";
import { LogoLockup } from "@/components/Logo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import LanguageHint from "@/components/LanguageHint";
import PhoneHomeMenu, { type MenuLink } from "@/components/PhoneHomeMenu";
import { SIGNUPS_OPEN, WAITLIST_HREF } from "@/lib/launchFlags";
import { accountRel } from "@/lib/seo/links";

// Un en-tête plein mais aéré (Philippe, 2026-10-07 : d'abord « too much
// information », puis « fill out the header a bit more ») : les sections,
// sans le texte « Connecté·e en tant que … ». « Comment ça marche » retiré :
// la section n'existe plus sur l'accueil (Philippe, 2026-11-06 : audit, on allège).
// De vraies pages plutôt que des parties de l'accueil (audit du 2026-12-30) :
// ce sont elles qui répondent aux recherches. `local` : en allemand, néerlandais
// et japonais, où la page n'existe pas, la partie de l'accueil.
const NAV_LINKS: readonly { href: string; key: string; local?: string }[] = [
  { href: "/logiciel-exercices-kine", key: "practitioners", local: "/#cote-kine" },
  { href: "/guides/comparatif-logiciel-exercices-kine", key: "comparison", local: "/#comparaison" },
  { href: "/tarifs", key: "pricing" },
  { href: "/#faq", key: "faq" },
  // Guides : lien depuis toutes les pages vers les articles (SEO, 2026-11-25).
  { href: "/guides", key: "guides" },
];

// L'état « connecté » arrive du serveur (components/SiteHeader.tsx) : le code
// de Clerk n'est plus chargé sur les pages publiques (audit vitesse du
// 2026-11-25).
export default function SiteHeaderClient({ signedIn, menu }: { signedIn: boolean; menu: MenuLink[] }) {
  const t = useTranslations("home.header");
  // En anglais, l'accueil et les guides ont leur adresse /en (lib/i18n/localizedPaths.ts).
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // The main header itself: visible only while actively scrolling down.
  // Scrolling up hides it immediately, and so does pausing — it's an
  // auto-hide toolbar, not a permanent fixture, once scrolled past the hero
  // (Philippe, 2026-09-09: "scrolling back up, or pausing, I want the bar to
  // disappear"). Always shown at the very top, where it's the page's own
  // full-width header rather than the floating pill.
  const [showHeader, setShowHeader] = useState(true);
  const lastY = useRef(0);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const isSignedIn = signedIn;
  // Téléphone (2026-12-28) : la barre n'offrait que « Se connecter », même dans
  // les guides où arrivent les kinés venus de Google. « Créer un compte » y est
  // maintenant partout, sauf en haut de l'accueil, où il est déjà dans
  // l'accroche juste en dessous. « Se connecter » passe alors dans le menu,
  // présent sur toutes les pages (2026-12-30 : les guides n'en avaient pas).
  const accountOnPhone = localizedHref("/", locale) !== pathname || scrolled;
  const [signingOut, setSigningOut] = useState(false);

  // Déconnexion depuis la page d'accueil (Philippe, 2026-10-12 : « le bouton
  // ne fonctionne pas »). Le <SignOutButton> de Clerk enchaînait sur une
  // navigation INTERNE vers /login — or cette page a plusieurs liens /login,
  // que Next précharge pendant qu'on est connecté : la réponse mémorisée est
  // alors « déjà connecté → /dashboard » (proxy.ts), et la déconnexion
  // ramenait dans l'espace. Depuis le 2026-11-25, Clerk n'est plus chargé ici :
  // on passe par /deconnexion (chargement complet, voulu), qui déconnecte avec
  // Clerk puis recharge l'accueil — aucune réponse en mémoire, et l'en-tête
  // repasse à « Se connecter ».
  const handleSignOut = () => {
    if (signingOut) return;
    setSigningOut(true);
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- chargement complet VOULU (voir plus haut).
    window.location.assign("/deconnexion");
  };

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const delta = y - lastY.current;

      if (y < 24) {
        setShowHeader(true);
        clearTimeout(hideTimer.current);
      } else if (delta > 4) {
        setShowHeader(true);
        clearTimeout(hideTimer.current);
        hideTimer.current = setTimeout(() => setShowHeader(false), 900);
      } else if (delta < -4) {
        setShowHeader(false);
        clearTimeout(hideTimer.current);
      }

      if (Math.abs(delta) > 4) lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(hideTimer.current);
    };
  }, []);

  return (
    <>
      {/* L'en-tête est posé par-dessus la page : elle descend de la même hauteur
          que lui sous l'heure et la batterie (0 sur ordinateur). */}
      <div aria-hidden className="h-[env(safe-area-inset-top)]" />
      {/* Apparition / disparition en glissant (0,25 s) : transition CSS, comme
          le reste de l'en-tête, au lieu de la bibliothèque motion — même
          mouvement, sans la charger sur les guides et les pages légales
          (audit vitesse du 2026-11-25). */}
      <header
        style={{
          transform: `translateY(${showHeader ? 0 : -80}px)`,
          opacity: showHeader ? 1 : 0,
          transition: [
            ...["top", "width", "border-radius", "background-color", "box-shadow", "padding"].map(
              (p) => `${p} 700ms cubic-bezier(.22,1,.36,1)`,
            ),
            "transform 250ms ease-in-out",
            "opacity 250ms ease-in-out",
          ].join(", "),
          pointerEvents: showHeader ? "auto" : "none",
          // Largeur en style direct (la classe arbitraire min()/calc() n'était
          // pas générée) : pleine largeur en haut de page, pastille de 1000 px
          // ensuite, avec une transition de largeur fluide (2026-10-07).
          width: scrolled ? "min(1000px, calc(100vw - 24px))" : "100%",
        }}
        className={`fixed left-1/2 z-50 -translate-x-1/2 ${
          scrolled
            ? "top-[calc(0.75rem+env(safe-area-inset-top))] rounded-full border border-blue-100/70 bg-white/70 px-6 py-3 max-sm:px-3 max-sm:py-2 shadow-lg shadow-blue-900/5 backdrop-blur-xl"
            : "top-0 rounded-none border-b border-transparent bg-[#f6f8fd] px-6 pb-4 pt-[calc(1rem+env(safe-area-inset-top))] max-sm:px-4"
        }`}
      >
        {/* Pastille de 1000 px une fois défilé (au lieu de 1080 : trop de vide,
            Philippe 2026-10-07) — une largeur FIXE, pas « à la taille du
            contenu », pour que le passage pleine largeur → pastille reste un
            glissement fluide et non un saut brutal. */}
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <Link href={localizedHref("/", locale)} prefetch={localizedHref("/", locale) !== pathname} className="flex shrink-0 items-center gap-2.5">
            {/* Logo et mot « EasyPhysio » sur une ligne, à l'échelle du menu
                (Philippe, 2026-10-07 : le nom était trop grand par rapport
                au reste, comme sur aurascan.app). */}
            <LogoLockup height={30} />
          </Link>

          <nav className="hidden items-center gap-7 text-[15px] font-medium text-slate-600 lg:flex">
            {NAV_LINKS.map((l) => ({ ...l, href: localizedHref(locale !== "fr" && locale !== "en" && l.local ? l.local : l.href, locale) })).map((l) => (
              // <Link prefetch> et pas <a> : avec <a>, chaque clic rechargeait tout
              // le site (et rejouait l'ouverture de l'accueil). La page est prête
              // avant le clic (vitesse, 2026-12-13). Les liens vers une section de
              // la page où l'on est déjà n'ont rien à préparer.
              <Link
                key={l.key}
                href={l.href}
                prefetch={l.href.split("#")[0] !== pathname}
                className="whitespace-nowrap transition hover:text-blue-700"
              >
                {t(`nav.${l.key}`)}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3 max-sm:gap-2">
            {/* Always visible and always functional: signed out, « Se
                connecter » opens the Clerk login form; signed in, it becomes
                « Mon espace » and goes straight to /dashboard (which itself
                routes instructor vs. patient) — no login page flash on the
                way (Philippe, 2026-10-02; proxy.ts does the same for every
                other /login link).
                Téléphone : le bouton bleu est « Créer un compte », juste en
                dessous dans l'accroche (2026-12-22). */}
            {/* Sélecteur de langue (2026-11-06) : seulement en haut de page —
                la pastille défilée (1000 px) n'a pas la place — et pas sur
                téléphone, où l'en-tête est déjà plein (il est alors dans le
                pied de page). */}
            {!scrolled && <LanguageSwitcher className="max-sm:hidden max-[600px]:hidden" />}
            <Link
              href={isSignedIn ? "/dashboard" : "/login"}
              rel={isSignedIn ? undefined : "nofollow"}
              // Connexion : préparée d'avance. L'espace privé (données de santé) :
              // jamais chargé depuis une page publique, seulement au clic.
              prefetch={isSignedIn ? null : true}
              className={`shrink-0 items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition active:scale-[0.97] ${
                !isSignedIn && accountOnPhone ? "max-sm:hidden " : ""
              }${
                isSignedIn
                  ? "inline-flex bg-blue-600 text-white shadow-sm hover:bg-blue-700"
                  : "inline-flex border border-slate-300 bg-white/60 text-slate-700 hover:border-blue-200 hover:bg-white"
              }`}
            >
              {isSignedIn ? t("mySpace") : t("signIn")}
            </Link>

            {!isSignedIn && (
              <Link
                href={SIGNUPS_OPEN ? "/signup/kine" : WAITLIST_HREF}
                rel={accountRel(SIGNUPS_OPEN ? "/signup/kine" : WAITLIST_HREF)}
                prefetch={SIGNUPS_OPEN}
                className={`shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition active:scale-[0.97] hover:bg-blue-700 max-sm:min-h-10 max-sm:px-3 max-sm:text-[13px] sm:inline-flex ${
                  accountOnPhone ? "inline-flex" : "hidden"
                }`}
              >
                {SIGNUPS_OPEN ? t("createAccount") : t("waitlist")}
              </Link>
            )}

            {isSignedIn && (
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                aria-label={signingOut ? t("signingOut") : t("signOut")}
                title={t("signOut")}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white/60 text-slate-500 transition active:scale-[0.97] hover:border-blue-200 hover:text-slate-800 disabled:opacity-50"
              >
                <LogOut className={`h-4 w-4 shrink-0 ${signingOut ? "animate-pulse" : ""}`} strokeWidth={1.75} />
              </button>
            )}
            <PhoneHomeMenu links={menu} />
          </div>
        </div>
      </header>
      {!scrolled && <LanguageHint />}
    </>
  );
}
