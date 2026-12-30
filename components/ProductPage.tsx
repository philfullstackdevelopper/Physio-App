import Link from "next/link";
import { useLocale } from "next-intl";
import GuidesShell, { GuideCta } from "@/components/GuidesShell";
import { localizedHref } from "@/lib/i18n/localizedPaths";

// Cadre commun de « Fonctionnalités » et « Tarifs » (2026-12-22) : les deux
// pages que ChatGPT et les moteurs vont lire chez l'éditeur. La réponse tient
// dans le premier paragraphe, les titres sont les questions qu'on se pose.

/** Date à avancer à chaque relecture des deux pages. */
export const PRODUCT_PAGES_CHECKED = "2026-12-23";

const BUTTON = "inline-flex items-center justify-center rounded-full px-6 py-3 font-medium transition active:scale-95";

export function ProductLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900">{children}</Link>;
}

export function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((b, i) => (
        <li key={i} className="flex gap-3 leading-relaxed text-slate-700">
          <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProductSection({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`mt-16 sm:mt-20 ${className}`}>
      <h2 className="font-display text-xl font-semibold leading-tight text-slate-900 sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

export function ProductFaq({ title, items }: { title: string; items: { question: string; answer: string }[] }) {
  return (
    <ProductSection title={title}>
      <div className="mt-6 grid gap-x-12 gap-y-7 sm:grid-cols-2">
        {items.map((f) => (
          <div key={f.question}>
            <h3 className="font-semibold text-slate-900">{f.question}</h3>
            <p className="mt-1.5 leading-relaxed text-slate-600">{f.answer}</p>
          </div>
        ))}
      </div>
    </ProductSection>
  );
}

export default function ProductPage(p: {
  title: string;
  answer: string;
  note?: string;
  updated: string;
  demo: string;
  account: string;
  source: string;
  /** Démo seulement : ni « créer un compte », ni bloc final d'inscription. */
  demoOnly?: boolean;
  children: React.ReactNode;
}) {
  const locale = useLocale();
  return (
    <GuidesShell>
      <main className="mx-auto max-w-5xl px-6 pb-20 pt-24 sm:pt-32">
        <header className="max-w-3xl">
          <h1 className="font-display text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-[2.6rem]">{p.title}</h1>
          <p className="mt-4 leading-relaxed text-slate-700 sm:text-lg">{p.answer}</p>
          {p.note && <p className="mt-4 rounded-2xl bg-blue-50 px-4 py-3 leading-relaxed text-slate-800">{p.note}</p>}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href={localizedHref("/demo", locale)} className={`${BUTTON} bg-blue-600 text-white shadow-sm hover:bg-blue-700`}>{p.demo}</Link>
            {!p.demoOnly && <Link href="/signup/kine" rel="nofollow" className={`${BUTTON} border border-slate-300 bg-white text-slate-900 hover:bg-slate-50`}>{p.account}</Link>}
          </div>
          <p className="mt-4 text-sm text-slate-500">{p.updated}</p>
        </header>
        {p.children}
        {!p.demoOnly && (
          <div className="mt-20">
            <GuideCta audience="kine" source={p.source} />
          </div>
        )}
      </main>
    </GuidesShell>
  );
}
