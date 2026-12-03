import type { Metadata } from "next";
import { InstitutionalPage } from "@/components/pages/InstitutionalPage";

export const metadata: Metadata = {
  title: "Política de Cancelamento",
  description: "Veja as informações publicadas sobre solicitações de cancelamento e atendimento do IPTV Play Brasil.",
};

export default function CancelamentoPage() {
  return (
    <InstitutionalPage title="Política de Cancelamento">
      <h2 className="mt-8 font-display text-xl font-bold text-white">1. Objetivo da política</h2>
      <p>
        Esta política explica como o consumidor pode solicitar o cancelamento da assinatura do IPTV Play Brasil, de forma clara e sem obstáculos desnecessários.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">2. Quem pode solicitar o cancelamento</h2>
      <p>
        O titular da contratação, ou pessoa autorizada, pode solicitar o cancelamento a qualquer momento.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">3. Como solicitar o cancelamento</h2>
      <p>
        O cancelamento deve ser solicitado pelo WhatsApp oficial, informando os dados necessários para localizar a contratação.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">4. Canal oficial de atendimento</h2>
      <p>
        Todo o atendimento ocorre pelo WhatsApp oficial. Não há painel administrativo ou sistema de cancelamento automático neste site.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">5. Informações necessárias para localizar a contratação</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Nome utilizado na contratação.</li>
        <li>Plano contratado.</li>
        <li>Data aproximada da contratação.</li>
        <li>Outras informações que ajudem a identificar o acesso.</li>
      </ul>

      <h2 className="mt-6 font-display text-xl font-bold text-white">6. Como funciona o processamento da solicitação</h2>
      <p>
        A equipe analisa a solicitação e confirma o cancelamento. O consumidor recebe a confirmação pelo WhatsApp.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">7. O que acontece com o acesso após o cancelamento</h2>
      <p>
        Após o cancelamento, o acesso pode permanecer disponível até o fim do período já pago, quando aplicável, conforme as condições da contratação.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">8. Diferença entre cancelamento e encerramento natural</h2>
      <p>
        O cancelamento é solicitado pelo consumidor antes do fim do período. O encerramento natural ocorre quando o período contratado termina sem renovação.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">9. Planos mensal, trimestral, semestral e anual</h2>
      <p>
        Os planos possuem durações diferentes. O cancelamento pode ser solicitado em qualquer plano; as condições de acesso restante seguem o período já pago.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">10. Situações de interrupção do serviço</h2>
      <p>
        Em caso de interrupção ou problemas técnicos, o consumidor deve contatar o suporte pelo WhatsApp para análise e orientação.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">11. Confirmação do pedido</h2>
      <p>
        O consumidor recebe a confirmação do cancelamento pelo canal oficial de atendimento.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">12. Direitos do consumidor</h2>
      <p>
        Esta política não retira direitos garantidos pela legislação brasileira, incluindo o Código de Defesa do Consumidor.
      </p>
    </InstitutionalPage>
  );
}