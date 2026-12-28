import ClientMessages from "@/components/ClientMessages";
import { ROOT_MESSAGES } from "@/lib/i18n/clientMessages";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ClientMessages only={ROOT_MESSAGES}>{children}</ClientMessages>;
}
