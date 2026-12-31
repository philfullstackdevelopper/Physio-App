import ClientMessages from "@/components/ClientMessages";
import { GUIDES_MESSAGES } from "@/lib/i18n/clientMessages";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ClientMessages only={GUIDES_MESSAGES}>{children}</ClientMessages>;
}
