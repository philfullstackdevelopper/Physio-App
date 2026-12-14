import ClientMessages from "@/components/ClientMessages";
import { STATS_MESSAGES } from "@/lib/i18n/clientMessages";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ClientMessages only={STATS_MESSAGES}>{children}</ClientMessages>;
}
