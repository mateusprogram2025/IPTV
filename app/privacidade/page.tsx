import type { Metadata } from "next";
import { InstitutionalPage } from "@/components/pages/InstitutionalPage";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Consulte as informações de privacidade e o tratamento de dados nos canais utilizados pelo IPTV Play Brasil.",
};

export default function PrivacidadePage() {
  return (
    <InstitutionalPage title="Política de Privacidade">
      <p className="text-sm text-gray/70">Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>

      <h2 className="mt-8 font-display text-xl font-bold text-white">1. Quais dados pessoais são efetivamente coletados</h2>
      <p>
        Este site não possui cadastro próprio, formulários de coleta ou banco de dados de clientes. Não coletamos dados pessoais diretamente por meio desta landing page.
      </p>
      <p>
        O contato comercial é iniciado pelo visitante diretamente no WhatsApp, por meio dos botões disponíveis. As informações fornecidas nesse canal são tratadas de acordo com a política de privacidade do WhatsApp/Meta.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">2. Por que esses dados são necessários</h2>
      <p>
        Como não coletamos dados neste site, não há finalidade de tratamento de dados pessoais por esta landing page. Os dados eventualmente fornecidos no WhatsApp são utilizados para atendimento, contratação e suporte.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">3. Como os dados são utilizados</h2>
      <p>
        Não utilizamos dados pessoais neste site. No WhatsApp, as informações são utilizadas exclusivamente para atendimento comercial e suporte, conforme a necessidade do consumidor.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">4. Compartilhamento com terceiros</h2>
      <p>
        Este site não compartilha dados com terceiros, pois não coleta dados. O WhatsApp, como serviço externo, possui sua própria política de privacidade e pode tratar dados conforme seus termos.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">5. Serviços externos que recebem informações</h2>
      <p>
        A única integração externa é o redirecionamento para o WhatsApp (wa.me). Nenhum outro serviço de rastreamento ou analytics é utilizado neste site.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">6. Proteção das informações</h2>
      <p>
        Como não há coleta de dados neste site, não há armazenamento próprio. Recomendamos que o consumidor utilize canais oficiais e evite compartilhar informações sensíveis em mensagens não solicitadas.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">7. Tempo de retenção dos dados</h2>
      <p>
        Este site não retém dados pessoais. Dados fornecidos no WhatsApp são mantidos conforme a política da plataforma e a necessidade de atendimento.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">8. Direitos do consumidor (LGPD)</h2>
      <p>
        O consumidor pode solicitar informações, correção ou exclusão de dados eventualmente tratados no WhatsApp, conforme aplicável, entrando em contato pelo canal oficial.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">9. Cookies e tecnologias de rastreamento</h2>
      <p>
        Este site pode utilizar cookies técnicos essenciais para funcionamento. Não utilizamos rastreadores de terceiros ou ferramentas de analytics.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">10. Contato sobre privacidade</h2>
      <p>
        Dúvidas sobre privacidade podem ser enviadas pelo WhatsApp oficial.
      </p>
    </InstitutionalPage>
  );
}