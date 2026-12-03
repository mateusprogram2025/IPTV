import type { Metadata } from "next";
import { InstitutionalPage } from "@/components/pages/InstitutionalPage";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Consulte os termos que descrevem o funcionamento e as condições divulgadas pelo IPTV Play Brasil.",
};

export default function TermosPage() {
  return (
    <InstitutionalPage title="Termos de Uso">
      <p className="text-sm text-gray/70">Última atualização: conforme publicação vigente no site.</p>

      <h2 className="mt-8 font-display text-xl font-bold text-white">1. Apresentação do serviço</h2>
      <p>
        O IPTV Play Brasil oferece uma experiência de entretenimento por meio de acesso contratado, com conteúdos audiovisuais e canais, quando disponíveis, mediante planos de assinatura. Este site é uma landing page informativa e não realiza cadastro, checkout ou processamento de pagamentos.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">2. Finalidade da plataforma</h2>
      <p>
        A plataforma tem como finalidade apresentar informações sobre o serviço, planos, preços, dispositivos compatíveis e canais oficiais de atendimento, direcionando o visitante ao WhatsApp para contratação, suporte e dúvidas.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">3. Funcionamento geral do acesso contratado</h2>
      <p>
        Após a contratação, o consumidor recebe as orientações necessárias para configuração de um aplicativo compatível. O acesso depende da disponibilidade técnica, da conexão com a internet e da compatibilidade do dispositivo utilizado.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">4. Planos disponíveis</h2>
      <p>Os planos atualmente divulgados são:</p>
      <ul className="list-disc space-y-1 pl-6">
        <li>Plano mensal — R$ 22,50 (1 mês de acesso).</li>
        <li>Plano trimestral — R$ 63,90 (3 meses de acesso), equivalente mensal R$ 21,30.</li>
        <li>Plano semestral — R$ 124,90 (6 meses de acesso), equivalente mensal R$ 20,82.</li>
        <li>Plano anual — R$ 239,90 (12 meses de acesso), equivalente mensal R$ 19,99.</li>
      </ul>

      <h2 className="mt-6 font-display text-xl font-bold text-white">5. Preços e condições comerciais</h2>
      <p>
        Os preços são apresentados em reais e podem ser alterados mediante comunicação prévia. A contratação é realizada diretamente pelo WhatsApp, onde as condições comerciais são confirmadas.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">6. Ativação e disponibilização do acesso</h2>
      <p>
        A disponibilização do acesso ocorre após a confirmação da contratação, com envio das orientações pelo canal oficial de atendimento. Não há ativação automática por este site.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">7. Responsabilidades do fornecedor</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Disponibilizar o acesso contratado conforme as condições acordadas.</li>
        <li>Prestar suporte pelo WhatsApp oficial.</li>
        <li>Comunicar alterações relevantes no serviço.</li>
      </ul>

      <h2 className="mt-6 font-display text-xl font-bold text-white">8. Responsabilidades do consumidor</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Utilizar o serviço de forma lícita e adequada.</li>
        <li>Manter conexão de internet estável e dispositivo compatível.</li>
        <li>Não compartilhar credenciais de forma indevida.</li>
        <li>Seguir as orientações de configuração.</li>
      </ul>

      <h2 className="mt-6 font-display text-xl font-bold text-white">9. Requisitos técnicos e compatibilidade</h2>
      <p>
        A compatibilidade depende do dispositivo e do aplicativo utilizado. Dispositivos suportados incluem Smart TVs, celulares, tablets, TV Boxes e computadores compatíveis, conforme confirmação.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">10. Necessidade de conexão com a internet</h2>
      <p>
        É necessário ter conexão com a internet para reproduzir os conteúdos. A qualidade da reprodução depende da velocidade e estabilidade da conexão do consumidor.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">11. Possíveis instabilidades técnicas</h2>
      <p>
        O serviço pode apresentar instabilidades temporárias decorrentes de manutenção, falhas de rede ou fatores externos. Não garantimos funcionamento ininterrupto.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">12. Manutenção e indisponibilidade</h2>
      <p>
        Manutenções podem ser realizadas para melhorar o serviço, podendo causar indisponibilidade temporária. Sempre que possível, serão comunicadas com antecedência.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">13. Suporte ao consumidor</h2>
      <p>
        O suporte é realizado exclusivamente pelo WhatsApp oficial. Não há painel administrativo ou sistema de atendimento próprio neste site.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">14. Uso adequado do serviço</h2>
      <p>
        O consumidor deve utilizar o serviço de acordo com a legislação vigente e com as condições acordadas, evitando usos que prejudiquem terceiros ou a operação do serviço.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">15. Condutas não permitidas</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Revenda ou redistribuição não autorizada do acesso.</li>
        <li>Tentativas de fraude ou manipulação do serviço.</li>
        <li>Uso que viole direitos de terceiros.</li>
      </ul>

      <h2 className="mt-6 font-display text-xl font-bold text-white">16. Proteção das informações</h2>
      <p>
        Este site não possui cadastro próprio nem banco de dados de clientes. O contato é iniciado pelo visitante diretamente no WhatsApp. Consulte a Política de Privacidade.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">17. Cancelamento e reembolso</h2>
      <p>
        O cancelamento e o reembolso seguem as políticas específicas disponíveis neste site, respeitando a legislação brasileira aplicável, incluindo o Código de Defesa do Consumidor.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">18. Atualizações dos termos</h2>
      <p>
        Os termos podem ser atualizados. A versão vigente estará sempre disponível nesta página. Recomendamos a leitura periódica.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">19. Legislação aplicável</h2>
      <p>
        Estes termos são regidos pela legislação brasileira. Eventuais disputas serão tratadas conforme a lei aplicável.
      </p>

      <h2 className="mt-6 font-display text-xl font-bold text-white">20. Canais oficiais de contato</h2>
      <p>
        Todo o atendimento é realizado pelo WhatsApp oficial. Consulte a página de Contato.
      </p>
    </InstitutionalPage>
  );
}