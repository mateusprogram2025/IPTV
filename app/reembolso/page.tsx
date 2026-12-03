import type { Metadata } from "next";
import { InstitutionalPage } from "@/components/pages/InstitutionalPage";

export const metadata: Metadata = {
  title: "Política de Reembolso",
  description: "Consulte as informações de solicitação e análise de reembolso do IPTV Play Brasil.",
};

export default function ReembolsoPage() {
  return (
    <InstitutionalPage title="Política de Reembolso">
      <h2 className="mt-8 font-display text-xl font-bold text-white">1. O que significa reembolso</h2>
      <p>
        Reembolso é a devolução de valores pagos, quando aplicável, conforme as condições da contratação e a legislação brasileira.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">2. Em quais situações o consumidor pode solicitar</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Cobrança incorreta ou duplicada.</li>
        <li>Problemas no serviço que não forem resolvidos pelo suporte.</li>
        <li>Direito de arrependimento, quando aplicável, nos termos do artigo 49 do Código de Defesa do Consumidor.</li>
      </ul>

      <h2 className="mt-6 font-display text-xl font-bold text-white">3. Como realizar a solicitação</h2>
      <p>
        A solicitação deve ser feita pelo WhatsApp oficial, informando os dados da contratação e o motivo do pedido.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">4. Informações que podem ser necessárias</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Nome utilizado na contratação.</li>
        <li>Plano contratado.</li>
        <li>Comprovante de pagamento, quando disponível.</li>
        <li>Descrição do problema.</li>
      </ul>

      <h2 className="mt-6 font-display text-xl font-bold text-white">5. Como funciona a análise do pedido</h2>
      <p>
        A equipe analisa a solicitação com base nas informações fornecidas e nas condições da contratação, respeitando a legislação aplicável.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">6. Como ocorre a devolução dos valores</h2>
      <p>
        Quando aprovado, a devolução é realizada pelo mesmo meio de pagamento utilizado, quando possível, ou por outro meio acordado.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">7. Prazos de processamento</h2>
      <p>
        Os prazos dependem do meio de pagamento e da análise do caso. Informações específicas são fornecidas durante o atendimento.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">8. Diferença entre reembolso, cancelamento e direito de arrependimento</h2>
      <p>
        O cancelamento encerra a assinatura. O reembolso devolve valores quando aplicável. O direito de arrependimento permite desistência em determinadas condições previstas em lei.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">9. Cobrança incorreta ou duplicada</h2>
      <p>
        Em caso de cobrança indevida, o consumidor deve contatar o suporte imediatamente para análise e correção.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">10. Serviço com problemas</h2>
      <p>
        Se o serviço apresentar problemas, o consumidor deve procurar o suporte para tentativa de resolução antes de solicitar reembolso.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">11. Acompanhamento da solicitação</h2>
      <p>
        O consumidor pode acompanhar o andamento pelo WhatsApp oficial.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">12. Respeito à legislação</h2>
      <p>
        Esta política não elimina direitos garantidos ao consumidor pela legislação brasileira, incluindo o Código de Defesa do Consumidor.
      </p>
    </InstitutionalPage>
  );
}