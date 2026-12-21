import ClientMessages from "@/components/ClientMessages";
import { KINE_MESSAGES } from "@/lib/i18n/clientMessages";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ClientMessages only={KINE_MESSAGES}>{children}</ClientMessages>;
}
