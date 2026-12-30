"use client";

import { useSearchParams } from "next/navigation";

/** Message d'erreur passé dans l'adresse (?error=…) : pour les écrans rendus
 *  par un layout, qui ne reçoit pas les paramètres de l'adresse. */
export default function UrlError() {
  const error = useSearchParams().get("error");
  return error ? <p role="alert" className="mt-4 rounded-xl bg-danger-soft p-3 text-sm text-danger">{error}</p> : null;
}
