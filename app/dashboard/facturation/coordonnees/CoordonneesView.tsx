"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { findMyCabinetByRpps, saveCoordonnees } from "./actions";

const field =
  "mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2 font-normal text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft";

type Fields = { name: string; address: string; phone: string; rpps: string; siret: string };

export default function CoordonneesView({ toPayments, isFrance, defaults }: { toPayments: boolean; isFrance: boolean; defaults: Fields }) {
  const t = useTranslations("dashboard.coordonnees");
  const tc = useTranslations("auth.cabinet");
  const [f, setF] = useState(defaults);
  const [error, setError] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [saving, startSave] = useTransition();
  const [searching, startSearch] = useTransition();
  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement>) => setF((v) => ({ ...v, [key]: e.target.value }));

  const search = () =>
    startSearch(async () => {
      const found = await findMyCabinetByRpps(f.rpps).catch(() => null);
      setNotFound(!found);
      if (found) setF((v) => ({ ...v, name: found.cabinetName ?? v.name, address: found.cabinetAddress ?? v.address, phone: found.phone ?? v.phone }));
    });

  return (
    <main>
      <div className="mx-auto w-full max-w-2xl p-5 max-sm:p-4 max-sm:pt-2 short:sm:py-3">
        <h1 className="text-xl font-semibold text-ink max-sm:text-2xl">{t("title")}</h1>
        <p className="mt-1 text-sm text-muted">{toPayments ? t("introPayments") : t("intro")}</p>
        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-danger-soft px-4 py-2 text-sm text-danger">
            {error}
          </p>
        )}
        <form
          className="mt-4 grid gap-3 rounded-2xl border border-line bg-surface p-5 max-sm:p-4 sm:grid-cols-2 short:mt-3 short:sm:p-4"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            startSave(async () => {
              const res = await saveCoordonnees(data);
              if (res?.error) setError(res.error);
            });
          }}
        >
          {toPayments && <input type="hidden" name="suite" value="paiements" />}
          {isFrance && (
            <div className="text-sm font-medium text-ink sm:col-span-2">
              <label htmlFor="coord-rpps">
                {tc("rppsLabel")} <span className="font-normal text-muted">{tc("optional")}</span>
              </label>
              <div className="flex items-end gap-2">
                <input id="coord-rpps" name="rpps" inputMode="numeric" value={f.rpps} onChange={set("rpps")} placeholder={tc("rppsPlaceholder")} className={field} />
                <button
                  type="button"
                  onClick={search}
                  disabled={searching || !f.rpps.trim()}
                  className="shrink-0 rounded-lg border border-line px-3 py-2 text-sm font-medium text-ink transition hover:bg-app-bg disabled:opacity-50"
                >
                  {searching ? tc("searching") : tc("findCabinet")}
                </button>
              </div>
              {notFound && <p className="mt-1 text-xs font-normal text-muted">{tc("notFound")}</p>}
            </div>
          )}
          <label className="text-sm font-medium text-ink sm:col-span-2">
            {tc("nameLabel")}
            <input name="name" required maxLength={120} value={f.name} onChange={set("name")} placeholder={tc("namePlaceholder")} className={field} />
          </label>
          <label className="text-sm font-medium text-ink sm:col-span-2">
            {tc("addressLabel")}
            <input name="address" required maxLength={300} autoComplete="street-address" value={f.address} onChange={set("address")} placeholder={tc("addressPlaceholder")} className={field} />
          </label>
          <label className="text-sm font-medium text-ink">
            {tc("phoneShortLabel")} <span className="font-normal text-muted">{tc("optional")}</span>
            <input name="phone" type="tel" maxLength={40} autoComplete="tel" value={f.phone} onChange={set("phone")} className={field} />
          </label>
          {isFrance && (
            <label className="text-sm font-medium text-ink">
              SIRET <span className="font-normal text-muted">{tc("optional")}</span>
              <input name="siret" inputMode="numeric" value={f.siret} onChange={set("siret")} placeholder={tc("siretPlaceholder")} className={field} />
            </label>
          )}
          <button type="submit" disabled={saving} className="rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-dark disabled:opacity-60 sm:col-span-2">
            {saving ? t("saving") : toPayments ? t("saveAndPayments") : t("save")}
          </button>
        </form>
      </div>
    </main>
  );
}
