import ClientMessages from "@/components/ClientMessages";
import { PRICING_MESSAGES } from "@/lib/i18n/clientMessages";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ClientMessages only={PRICING_MESSAGES}>{children}</ClientMessages>;
}
