import type { Metadata } from "next";
import { InstitutionalPage } from "@/components/pages/InstitutionalPage";

export const metadata: Metadata = {
  title: "Sobre o serviço",
  description: "Conheça o IPTV Play Brasil, sua proposta e os canais oficiais de atendimento.",
};

export default function SobrePage() {
  return (
    <InstitutionalPage title="Sobre o serviço">
      <h2 className="mt-8 font-display text-xl font-bold text-white">1. O que é o IPTV Play Brasil</h2>
      <p>
        O IPTV Play Brasil é um serviço de entretenimento que oferece acesso a conteúdos audiovisuais e canais, quando disponíveis, mediante planos de assinatura.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">2. Objetivo do serviço</h2>
      <p>
        Proporcionar uma experiência prática e acessível de entretenimento, com planos que cabem no bolso e atendimento direto pelo WhatsApp.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">3. Como funciona a contratação</h2>
      <p>
        O visitante escolhe um plano no site e é direcionado ao WhatsApp, onde a contratação é confirmada com a equipe.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">4. Como solicitar informações</h2>
      <p>
        Informações podem ser solicitadas pelo WhatsApp oficial a qualquer momento.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">5. Disponibilização do acesso</h2>
      <p>
        Após a confirmação da contratação, as orientações de configuração são enviadas pelo WhatsApp oficial.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">6. Compatibilidade</h2>
      <p>
        A compatibilidade depende do dispositivo e do aplicativo utilizado. Consulte a seção de aplicativos e dispositivos para mais informações.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">7. Suporte</h2>
      <p>
        O suporte é realizado pelo WhatsApp oficial, de forma direta e personalizada.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">8. Planos</h2>
      <p>
        Conheça os planos disponíveis na página inicial, com valores e equivalentes mensais.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">9. Canais oficiais de atendimento</h2>
      <p>
        Todo o atendimento é realizado pelo WhatsApp oficial. Consulte a página de Contato.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">10. Utilização</h2>
      <p>
        O serviço deve ser utilizado de acordo com a legislação vigente e as condições acordadas.
      </p>
    </InstitutionalPage>
  );
}