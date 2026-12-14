import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { pickMessages } from "@/lib/i18n/clientMessages";

/**
 * Textes disponibles pour les composants « use client » placés dessous
 * (règles : lib/i18n/clientMessages.ts). Sans `only` : tous les textes.
 * Remplace entièrement les textes d'un cadre plus haut, d'où les listes
 * complètes. Les composants serveur (getTranslations) ne sont pas concernés.
 */
export default async function ClientMessages({ only, children }: { only?: readonly string[]; children: React.ReactNode }) {
  const all = await getMessages();
  return (
    <NextIntlClientProvider messages={only ? pickMessages(all, only) : all}>{children}</NextIntlClientProvider>
  );
}
