import type { Metadata } from "next";
import { InstitutionalPage } from "@/components/pages/InstitutionalPage";
import { waLink, WA_MESSAGES, WHATSAPP } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contato",
  description: "Entre em contato com a equipe do IPTV Play Brasil pelos canais oficiais.",
};

export default function ContatoPage() {
  return (
    <InstitutionalPage title="Contato">
      <p>
        Todo o atendimento é realizado pelo WhatsApp oficial.
      </p>
      <p>
        Número: {WHATSAPP.number}
      </p>
      <a
        href={waLink(WA_MESSAGES.general)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-red px-6 py-3 text-sm font-bold text-white transition hover:bg-red-neon"
      >
        Falar no WhatsApp
      </a>
    </InstitutionalPage>
  );
}