"use client";

// Formulaire de connexion maison (Philippe, 2026-12-14). Celui de Clerk ne
// s'affichait qu'après avoir téléchargé et démarré tout son code d'interface :
// 3 s sur un bon téléphone, 9 à 10 s sur un lent. Ici le formulaire arrive
// avec la page ; Clerk démarre pendant qu'on écrit son adresse.
//
// Clerk fait toujours tout le travail de sécurité : ce formulaire ne fait que
// lui transmettre l'adresse, le mot de passe ou le choix « Google ». Tout cas
// moins courant (mot de passe oublié, code par e-mail, nouvel appareil, double
// vérification, retour de Google) passe par les écrans de Clerk, sous
// /login/… (app/login/[[...rest]]/page.tsx).
//
// L'aspect reprend, aux pixels près, la carte de Clerk qu'on avait avant.

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useAuth, useClerk } from "@clerk/nextjs";
import { clerkErrorCode, clerkStepFor, internalRedirect, toLoginError, type LoginError } from "@/lib/auth/loginErrors";

const AFTER_LOGIN = "/apres-connexion";
// Si Clerk n'a pas démarré au bout de ce délai, on le dit au lieu de tourner.
const CLERK_TIMEOUT_MS = 20_000;

type Request = { kind: "email"; email: string; password: string } | { kind: "password"; password: string } | { kind: "google" };

const noop = () => () => {};

/** Faux tant que la page n'est pas devenue interactive. */
function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false);
}

const inputClass =
  "block h-8 w-full rounded-[6px] bg-white px-3 py-[7px] text-[13px] leading-[18px] text-[#131316] outline-none transition-shadow placeholder:text-[#131316]/60 [@supports(-webkit-touch-callout:none)]:text-base";
const inputOk =
  "shadow-[0_0_0_1px_rgba(0,0,0,0.11),0_0_1px_0_rgba(0,0,0,0.07)] hover:shadow-[0_0_0_1px_rgba(0,0,0,0.13),0_0_1px_0_rgba(0,0,0,0.07)] focus:shadow-[0_0_0_1px_rgba(0,0,0,0.28),0_0_0_4px_rgba(0,0,0,0.08)]";
const inputBad = "shadow-[0_0_0_1px_rgba(239,68,68,0.5)] focus:shadow-[0_0_0_1px_rgba(239,68,68,0.6),0_0_0_4px_rgba(239,68,68,0.16)]";
const linkClass = "font-medium text-[#2f3037] hover:underline";

export default function LoginForm() {
  const t = useTranslations("auth.login.form");
  const router = useRouter();
  const clerk = useClerk();
  const { isLoaded, isSignedIn } = useAuth();
  const hydrated = useHydrated();

  const [step, setStep] = useState<"email" | "password">("email");
  const [email, setEmail] = useState("");
  // Demande en cours : elle attend que Clerk soit prêt, puis elle part.
  const [pending, setPending] = useState<Request | null>(null);
  const [error, setError] = useState<LoginError | null>(null);
  const [reveal, setReveal] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const running = useRef(false);

  const target = () =>
    internalRedirect(new URLSearchParams(window.location.search).get("redirect_url"), window.location.origin) ?? AFTER_LOGIN;

  // Écran de Clerk pour la suite (même connexion en cours, même retour prévu).
  const openClerkStep = (path: string, reset = false) => {
    const search = new URLSearchParams(window.location.search);
    if (reset) search.set("__clerk_reset_password", "true");
    const q = search.toString();
    router.push(q ? `${path}?${q}` : path);
  };

  // Écran du mot de passe. Nouvelle entrée d'historique : « retour » (ou le
  // crayon) ramène à l'adresse e-mail.
  const showPasswordStep = () => {
    window.history.pushState(null, "", window.location.href);
    setStep("password");
  };

  async function send(request: Request) {
    const signIn = clerk.client?.signIn;
    if (!signIn) throw new Error("clerk client missing");
    if (request.kind === "google") {
      const to = new URL(target(), window.location.origin).href;
      const back = new URL("/login/sso-callback", window.location.origin);
      back.searchParams.set("sign_in_fallback_redirect_url", new URL(AFTER_LOGIN, window.location.origin).href);
      if (target() !== AFTER_LOGIN) back.searchParams.set("redirect_url", to);
      await signIn.authenticateWithRedirect({ strategy: "oauth_google", redirectUrl: back.href, redirectUrlComplete: to });
      return; // le navigateur part chez Google
    }

    let attempt = signIn;
    if (request.kind === "email") {
      attempt = await signIn.create({ identifier: request.email });
    }
    if (attempt.status === "needs_first_factor") {
      const hasPassword = attempt.supportedFirstFactors?.some((f) => f.strategy === "password");
      if (!hasPassword) return openClerkStep("/login/factor-one"); // compte Google, code par e-mail…
      if (!request.password) {
        showPasswordStep();
        return setPending(null);
      }
      if (request.kind === "email") showPasswordStep();
      attempt = await attempt.attemptFirstFactor({ strategy: "password", password: request.password });
    }
    if (attempt.status === "complete") {
      await clerk.setActive({ session: attempt.createdSessionId, redirectUrl: target() });
      return; // la page suivante arrive ; le bouton reste occupé jusque-là
    }
    const next = clerkStepFor(attempt.status);
    if (!next) throw new Error("no answer from Clerk"); // hors ligne : message « réseau »
    openClerkStep(next);
  }

  async function run(request: Request) {
    try {
      await send(request);
    } catch (e) {
      const code = clerkErrorCode(e);
      if (code === "session_exists" || code === "identifier_already_signed_in") {
        window.location.assign(target());
        return;
      }
      setError(toLoginError(e));
      setPending(null);
      // Après le rendu : le champ n'est plus désactivé.
      setTimeout(() => (passwordRef.current?.tabIndex === 0 ? passwordRef : emailRef).current?.focus(), 0);
    } finally {
      running.current = false;
    }
  }

  useEffect(() => {
    if (!pending || running.current) return;
    if (isLoaded) {
      running.current = true;
      void Promise.resolve().then(() => run(pending));
      return;
    }
    const timer = setTimeout(() => {
      setPending(null);
      setError({ key: "network" });
    }, CLERK_TIMEOUT_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending, isLoaded]);

  // Déjà connecté (le serveur ne l'a pas vu, ex. session renouvelée à l'instant).
  useEffect(() => {
    if (isLoaded && isSignedIn && !running.current) void clerk.navigate(target());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, isSignedIn]);

  // Retour de Google en échec (annulé, refusé) : Clerk renvoie ici avec
  // l'erreur gardée dans la connexion en cours. On la dit une fois, puis on
  // repart d'une connexion neuve.
  useEffect(() => {
    if (!isLoaded || isSignedIn || running.current) return;
    const client = clerk.client;
    const failed =
      client?.signIn?.firstFactorVerification?.error ?? client?.signUp?.verifications?.externalAccount?.error;
    if (!failed) return;
    void Promise.resolve().then(() => setError({ key: "google" }));
    void client?.signIn.create({}).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded]);

  useEffect(() => {
    const back = () => {
      if (passwordRef.current) passwordRef.current.value = "";
      setStep("email");
      setError(null);
      setPending(null);
    };
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);

  const onPassword = step === "password";
  useEffect(() => {
    if (onPassword) passwordRef.current?.focus();
  }, [onPassword]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pending) return;
    const password = passwordRef.current?.value ?? "";
    if (onPassword) {
      if (!password) return setError({ key: "required" });
      setError(null);
      setPending({ kind: "password", password });
      return;
    }
    const value = (emailRef.current?.value ?? "").trim();
    if (!value) return setError({ key: "required" });
    if (!/^.*@[a-zA-Z0-9-]+\.[a-zA-Z0-9.-]+$/.test(value)) return setError({ key: "email" });
    setError(null);
    setEmail(value);
    // Mot de passe déjà rempli par le navigateur : les deux partent d'un coup.
    setPending({ kind: "email", email: value, password });
  };

  const signUpHref = () => {
    const to = internalRedirect(new URLSearchParams(window.location.search).get("redirect_url"), window.location.origin);
    return to ? `/signup/kine#/?redirect_url=${encodeURIComponent(new URL(to, window.location.origin).href)}` : "/signup/kine";
  };

  const errorText = error ? t(`errors.${error.key}`, { minutes: error.minutes ?? 0 }) : null;
  const errorLine = errorText && (
    <p id="login-error" role="alert" className="mt-2 flex gap-1 text-left text-[13px] leading-[18px] text-[#ef4444]">
      <svg viewBox="0 0 16 16" fill="none" aria-hidden className="mt-px h-4 w-4 shrink-0">
        <path d="M8 5.75v1.5m0 3v.01M13.25 8a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {errorText}
    </p>
  );
  const busy = pending !== null;

  return (
    <div className="w-[25rem] max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-xl text-[#212126] shadow-[0_5px_15px_0_rgba(0,0,0,0.08),0_15px_35px_-5px_rgba(0,0,0,0.2),0_0_0_1px_rgba(0,0,0,0.07)]">
      <div className="relative rounded-lg bg-white px-[39px] pb-6 pt-[23px] shadow-[0_0_2px_0_rgba(0,0,0,0.08),0_1px_2px_0_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.03)]">
        <Link href="/" className="mx-auto block h-12 w-12" aria-label="EasyPhysio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/login-logo.webp" alt="" width={48} height={48} className="h-12 w-12" />
        </Link>
        <h1 className="mt-4 text-center text-[17px] font-bold leading-6">
          <span className="whitespace-pre text-[#1d4ed8]">EasyPhysio · </span>
          {onPassword ? t("passwordTitle") : t("title")}
        </h1>

        {onPassword ? (
          <div className="ph-no-capture mt-1 flex items-center justify-center gap-2">
            <p className="truncate text-[13px] leading-[18px] text-[#212126]/65">{email}</p>
            <button type="button" onClick={() => window.history.back()} aria-label={t("editEmail")} className="shrink-0 text-[#2f3037]">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden className="h-4 w-4">
                <path d="M10.75 13.25h2.5M9.237 3.443l-5.055 4.89a2 2 0 0 0-.562 1.003l-.87 3.914 3.705-.872c.357-.084.683-.264.944-.52l5.228-5.138a2.376 2.376 0 0 0-.066-3.277 2.34 2.34 0 0 0-3.324 0Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              disabled={!hydrated || busy}
              onClick={() => {
                setError(null);
                setPending({ kind: "google" });
              }}
              className="mt-5 flex h-8 w-full items-center justify-center gap-3 rounded-[6px] text-[13px] font-medium leading-[18px] text-black/[0.62] shadow-[0_0_0_1px_rgba(0,0,0,0.07),0_2px_3px_-1px_rgba(0,0,0,0.08),0_1px_0_0_rgba(0,0,0,0.02)] transition-colors hover:bg-black/[0.03]"
            >
              {pending?.kind === "google" ? <Spinner /> : <GoogleMark />}
              {t("google")}
            </button>
            <div className="mt-4 flex items-center gap-4 text-[13px] leading-[18px] text-[#212126]/65">
              <span className="h-px flex-1 bg-black/[0.07]" />
              {t("or")}
              <span className="h-px flex-1 bg-black/[0.07]" />
            </div>
          </>
        )}

        <form onSubmit={submit} noValidate className={`relative ${onPassword ? "mt-5" : "mt-4"}`}>
          {/* Les deux champs restent dans le formulaire : les gestionnaires de
              mots de passe remplissent alors l'adresse et le mot de passe
              ensemble, dès le premier écran. */}
          <div className={onPassword ? "hidden" : ""}>
            <label htmlFor="identifier-field" className="mb-2 block w-fit text-[13px] font-medium leading-[18px]">
              {t("email")}
            </label>
            <input
              ref={emailRef}
              id="identifier-field"
              name="identifier"
              type="email"
              inputMode="email"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              required
              readOnly={busy}
              placeholder={t("emailPlaceholder")}
              aria-invalid={!onPassword && !!error}
              aria-describedby={error ? "login-error" : undefined}
              className={`${inputClass} ${!onPassword && error && error.key !== "google" ? inputBad : inputOk}`}
            />
            {!onPassword && errorLine}
          </div>

          <div
            className={onPassword ? "" : "pointer-events-none absolute left-0 top-0 h-px w-full overflow-hidden opacity-0"}
            aria-hidden={!onPassword}
          >
            <div className="mb-2 flex items-center justify-between">
              <label htmlFor="password-field" className="text-[13px] font-medium leading-[18px]">
                {t("password")}
              </label>
              <button
                type="button"
                tabIndex={onPassword ? 0 : -1}
                onClick={() => openClerkStep("/login/factor-one", true)}
                className={`${linkClass} text-xs`}
              >
                {t("forgot")}
              </button>
            </div>
            <div className="relative">
              <input
                ref={passwordRef}
                id="password-field"
                name="password"
                type={reveal ? "text" : "password"}
                autoComplete="current-password"
                tabIndex={onPassword ? 0 : -1}
                readOnly={busy}
                placeholder={t("passwordPlaceholder")}
                aria-invalid={onPassword && !!error}
                aria-describedby={error ? "login-error" : undefined}
                className={`ph-no-capture ${inputClass} !pr-10 ${onPassword && error ? inputBad : inputOk}`}
              />
              <button
                type="button"
                tabIndex={onPassword ? 0 : -1}
                onClick={() => setReveal((v) => !v)}
                aria-label={reveal ? t("hidePassword") : t("showPassword")}
                aria-pressed={reveal}
                className="absolute right-[3px] top-[3px] flex h-[26px] w-8 items-center justify-center rounded-[3px] text-black/40 hover:text-black/60"
              >
                <svg viewBox="0 0 16 16" fill="none" aria-hidden className="h-4 w-4">
                  <path d="M13.75 8c0 .5-1.55 4.75-5.75 4.75S2.25 8.5 2.25 8 3.8 3.25 8 3.25 13.75 7.5 13.75 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9.25 8a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  {reveal && <path d="m3 3 10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}
                </svg>
              </button>
            </div>
            {onPassword && errorLine}
          </div>

          <button
            type="submit"
            // Pas avant que la page soit interactive : l'envoi natif du
            // navigateur mettrait l'adresse e-mail dans l'URL.
            disabled={!hydrated || busy}
            className="mt-5 flex h-8 w-full items-center justify-center rounded-[6px] bg-[#2f3037] bg-linear-to-b from-white/[0.11] to-transparent text-[13px] font-medium leading-[18px] text-white shadow-[0_0_0_1px_#2f3037,inset_0_1px_1px_0_rgba(255,255,255,0.07),0_2px_3px_0_rgba(34,42,53,0.2),0_1px_1px_0_rgba(0,0,0,0.24)] transition-colors hover:bg-[#44454d]"
          >
            {busy && pending.kind !== "google" ? (
              <Spinner label={t("continue")} />
            ) : (
              <>
                {t("continue")}
                <svg viewBox="0 0 16 16" fill="none" aria-hidden className="ml-2 h-4 w-4 opacity-60">
                  <path d="M9.5 8.25 6 6v4.5l3.5-2.25Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </>
            )}
          </button>
        </form>

        {onPassword && (
          <button
            type="button"
            onClick={() => openClerkStep("/login/factor-one", true)}
            className={`${linkClass} mx-auto mt-4 block text-[13px] leading-[18px]`}
          >
            {t("otherMethod")}
          </button>
        )}
        {/* Emplacement où Clerk pose sa vérification anti-robots s'il en demande une. */}
        <div id="clerk-captcha" className="empty:hidden" />
      </div>

      <div className="bg-[#f7f7f7]">
        {!onPassword && (
          <p className="flex justify-center gap-1 border-b border-black/[0.07] px-8 py-4 text-[13px] leading-[18px] text-[#212126]/65">
            {t("noAccount")}
            <Link
              href="/signup/kine"
              prefetch
              onClick={(e) => {
                const href = signUpHref();
                if (href === "/signup/kine") return;
                e.preventDefault();
                router.push(href);
              }}
              className={linkClass}
            >
              {t("signUp")}
            </Link>
          </p>
        )}
        <p className="flex h-12 items-center justify-center gap-1 text-xs font-medium text-[#212126]/65">
          Secured by
          <a href="https://go.clerk.com/components" target="_blank" rel="noopener" aria-label="Clerk">
            <ClerkMark />
          </a>
        </p>
      </div>
    </div>
  );
}

function Spinner({ label }: { label?: string }) {
  return (
    <span role="status" aria-label={label} className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className="h-4 w-4">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24.01 24.01 0 0 0 0 21.56l7.98-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function ClerkMark() {
  return (
    <svg viewBox="0 0 50 14" fill="none" aria-hidden className="h-[14px] w-12">
      <ellipse cx="7.889" cy="7" rx="2.187" ry="2.188" fill="currentColor" />
      <path d="M11.83 12.18a.415.415 0 0 1-.05.64A6.967 6.967 0 0 1 7.888 14a6.967 6.967 0 0 1-3.891-1.18.415.415 0 0 1-.051-.64l1.598-1.6a.473.473 0 0 1 .55-.074 3.92 3.92 0 0 0 1.794.431 3.92 3.92 0 0 0 1.792-.43.473.473 0 0 1 .551.074l1.599 1.598Z" fill="currentColor" />
      <path opacity="0.5" d="M11.78 1.18a.415.415 0 0 1 .05.64l-1.598 1.6a.473.473 0 0 1-.55.073 3.937 3.937 0 0 0-5.3 5.3.473.473 0 0 1-.074.55L2.71 10.942a.415.415 0 0 1-.641-.051 7 7 0 0 1 9.71-9.71Z" fill="currentColor" />
      <path fillRule="evenodd" clipRule="evenodd" d="M23.748 1.422c0-.06.05-.11.11-.11h1.64c.06 0 .11.05.11.11v11.156a.11.11 0 0 1-.11.11h-1.64a.11.11 0 0 1-.11-.11V1.422Zm-2.315 8.9a.112.112 0 0 0-.15.004 2.88 2.88 0 0 1-.884.569c-.36.148-.747.222-1.137.219-.33.01-.658-.047-.965-.166a2.422 2.422 0 0 1-.817-.527c-.424-.432-.668-1.05-.668-1.785 0-1.473.98-2.48 2.45-2.48.394-.005.785.074 1.144.234.325.144.617.35.86.607.04.044.11.049.155.01l1.108-.959a.107.107 0 0 0 .01-.152c-.832-.93-2.138-1.412-3.379-1.412-2.499 0-4.27 1.686-4.27 4.166 0 1.227.44 2.26 1.182 2.99.743.728 1.801 1.157 3.022 1.157 1.53 0 2.763-.587 3.485-1.34a.107.107 0 0 0-.009-.155l-1.137-.98Zm13.212-1.14a.108.108 0 0 1-.107.096H28.79a.106.106 0 0 0-.104.132c.286 1.06 1.138 1.701 2.302 1.701a2.59 2.59 0 0 0 1.136-.236 2.55 2.55 0 0 0 .862-.645.08.08 0 0 1 .112-.01l1.155 1.006c.044.039.05.105.013.15-.698.823-1.828 1.42-3.38 1.42-2.386 0-4.185-1.651-4.185-4.162 0-1.232.424-2.264 1.13-2.994.373-.375.82-.67 1.314-.87a3.968 3.968 0 0 1 1.557-.285c2.419 0 3.983 1.701 3.983 4.05a6.737 6.737 0 0 1-.04.647Zm-5.924-1.524a.104.104 0 0 0 .103.133h3.821c.07 0 .123-.066.103-.134-.26-.901-.921-1.503-1.947-1.503a2.13 2.13 0 0 0-.88.16 2.1 2.1 0 0 0-.733.507 2.242 2.242 0 0 0-.467.837Zm11.651-3.172c.061-.001.11.048.11.109v1.837a.11.11 0 0 1-.117.109 7.17 7.17 0 0 0-.455-.024c-1.43 0-2.27 1.007-2.27 2.329v3.732a.11.11 0 0 1-.11.11h-1.64a.11.11 0 0 1-.11-.11v-7.87c0-.06.049-.109.11-.109h1.64c.06 0 .11.05.11.11v1.104a.011.011 0 0 0 .02.007c.64-.857 1.587-1.333 2.587-1.333l.125-.001Zm4.444 4.81a.035.035 0 0 1 .056.006l2.075 3.334a.11.11 0 0 0 .093.052h1.865a.11.11 0 0 0 .093-.168L46.152 7.93a.11.11 0 0 1 .012-.131l2.742-3.026a.11.11 0 0 0-.081-.183h-1.946a.11.11 0 0 0-.08.036l-3.173 3.458a.11.11 0 0 1-.19-.074V1.422a.11.11 0 0 0-.11-.11h-1.64a.11.11 0 0 0-.11.11v11.156c0 .06.05.11.11.11h1.64a.11.11 0 0 0 .11-.11v-1.755a.11.11 0 0 1 .03-.075l1.35-1.452Z" fill="currentColor" />
    </svg>
  );
}
