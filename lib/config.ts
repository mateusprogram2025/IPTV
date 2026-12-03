export const BRAND = {
  name: "IPTV PLAY BRASIL",
  tagline: "Seu entretenimento, seu jeito.",
  year: new Date().getFullYear(),
};

export const WHATSAPP = {
  number: "+55 81 99943-0945",
  baseUrl: "https://wa.me/5581999430945",
};

export const WA_MESSAGES = {
  trial: "Olá! Gostaria de fazer um teste gratuito do IPTV Play Brasil. Como faço para começar?",
  monthly: "Olá! Tenho interesse no plano mensal de R$ 22,50 do IPTV Play Brasil. Gostaria de contratar.",
  quarterly: "Olá! Tenho interesse no plano trimestral de R$ 63,90 do IPTV Play Brasil. Gostaria de contratar.",
  semiannual: "Olá! Tenho interesse no plano semestral de R$ 124,90 do IPTV Play Brasil. Gostaria de contratar.",
  annual: "Olá! Tenho interesse no plano anual de R$ 239,90 do IPTV Play Brasil. Gostaria de contratar.",
  support: "Olá! Preciso de ajuda com o serviço IPTV Play Brasil. Poderiam me atender?",
  doubts: "Olá! Conheci o IPTV Play Brasil pelo site e gostaria de tirar algumas dúvidas.",
  referral: "Olá! Gostaria de saber mais sobre a promoção de indicação de amigos.",
  general: "Olá! Gostaria de mais informações sobre o IPTV Play Brasil.",
};

export function waLink(message: string) {
  return `${WHATSAPP.baseUrl}?text=${encodeURIComponent(message)}`;
}

export type Plan = {
  id: string;
  name: string;
  months: number;
  total: string;
  monthly: string;
  badge?: string;
  highlight?: boolean;
  messageKey: keyof typeof WA_MESSAGES;
};

export const PLANS: Plan[] = [
  {
    id: "monthly",
    name: "MENSAL",
    months: 1,
    total: "R$ 22,50",
    monthly: "R$ 22,50",
    messageKey: "monthly",
  },
  {
    id: "quarterly",
    name: "TRIMESTRAL",
    months: 3,
    total: "R$ 63,90",
    monthly: "R$ 21,30",
    badge: "MAIS VENDIDO",
    highlight: true,
    messageKey: "quarterly",
  },
  {
    id: "semiannual",
    name: "SEMESTRAL",
    months: 6,
    total: "R$ 124,90",
    monthly: "R$ 20,82",
    messageKey: "semiannual",
  },
  {
    id: "annual",
    name: "ANUAL",
    months: 12,
    total: "R$ 239,90",
    monthly: "R$ 19,99",
    badge: "MELHOR CUSTO-BENEFÍCIO",
    messageKey: "annual",
  },
];

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Conheça o serviço", href: "#servico" },
  { label: "Aplicativos", href: "#aplicativos" },
  { label: "Planos", href: "#planos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

export const BENEFITS = [
  { title: "Canais ao vivo", desc: "Acesse canais de diferentes categorias em uma experiência prática." },
  { title: "Filmes", desc: "Um acervo variado para todos os gostos e momentos." },
  { title: "Séries", desc: "Maratonas e novidades para acompanhar quando quiser." },
  { title: "Entretenimento", desc: "Conteúdo para toda a família em um só lugar." },
  { title: "Esportes", desc: "Eventos esportivos quando disponíveis no catálogo." },
  { title: "Compatibilidade", desc: "Funciona em dispositivos suportados e confirmados." },
  { title: "Praticidade", desc: "Configuração simples e uso intuitivo." },
  { title: "Atendimento", desc: "Suporte direto pelo WhatsApp." },
];

export const DEVICES = [
  { name: "Smart TVs", desc: "Compatível com modelos suportados." },
  { name: "Celulares", desc: "Android e iPhone." },
  { name: "Tablets", desc: "Android e iPad." },
  { name: "TV Boxes", desc: "Dispositivos compatíveis confirmados." },
  { name: "Computadores", desc: "Windows, macOS e Linux." },
];

export const APPS = [
  { name: "Smart TV", desc: "Aplicativo otimizado para televisores compatíveis.", devices: "Samsung, LG, Android TV e outros suportados" },
  { name: "Celular", desc: "Reprodução estável em smartphones.", devices: "Android e iPhone" },
  { name: "Tablet", desc: "Experiência confortável em telas maiores.", devices: "Android e iPad" },
  { name: "TV Box", desc: "Configuração simples em dispositivos dedicados.", devices: "Modelos compatíveis confirmados" },
  { name: "Computador", desc: "Acesso via aplicativos ou navegador.", devices: "Windows, macOS e Linux" },
];

export const FAQS = [
  { q: "O que é IPTV?", a: "IPTV é uma tecnologia que permite distribuir conteúdo televisivo pela internet, oferecendo uma maneira diferente de acessar conteúdos de entretenimento." },
  { q: "Como funciona?", a: "Você escolhe um plano, entra em contato pelo WhatsApp e recebe as orientações para configurar um aplicativo compatível e aproveitar os conteúdos autorizados disponíveis." },
  { q: "Preciso de internet?", a: "Sim. É necessário ter uma conexão de internet estável para reproduzir os conteúdos." },
  { q: "Quais dispositivos são compatíveis?", a: "Smart TVs, celulares, tablets, TV Boxes e computadores compatíveis, conforme confirmação de compatibilidade." },
  { q: "Como recebo meu acesso?", a: "Após a contratação, as orientações de acesso e configuração são enviadas diretamente pelo WhatsApp." },
  { q: "Como faço para contratar?", a: "Escolha o plano desejado no site e clique em contratar. Você será direcionado ao WhatsApp com a mensagem preenchida para finalizar." },
  { q: "Como funciona o teste gratuito?", a: "Entre em contato pelo WhatsApp e consulte a disponibilidade do teste gratuito. O teste é combinado diretamente com nossa equipe." },
  { q: "Como entro em contato com o suporte?", a: "Todo o suporte é realizado pelo WhatsApp no número oficial." },
  { q: "Posso cancelar minha assinatura?", a: "Sim. Você pode solicitar o cancelamento a qualquer momento pelo WhatsApp, conforme as condições da política de cancelamento." },
  { q: "Existe reembolso?", a: "O reembolso pode ser solicitado em situações previstas na legislação e nas políticas do serviço. Consulte a Política de Reembolso." },
  { q: "Como contratar?", a: "Escolha o plano desejado no site e clique em contratar. Você será direcionado ao WhatsApp com a mensagem preenchida para finalizar." },
  { q: "Como solicitar um teste?", a: "Entre em contato pelo WhatsApp e consulte a disponibilidade do teste gratuito." },
  { q: "Como funciona a ativação?", a: "A ativação ocorre após a confirmação da contratação, com envio das orientações pelo WhatsApp." },
  { q: "Quais são os planos disponíveis?", a: "Mensal, trimestral, semestral e anual, com valores e equivalentes mensais na seção de planos." },
  { q: "Como realizar o pagamento?", a: "O pagamento é combinado diretamente pelo WhatsApp, conforme as condições informadas." },
  { q: "Como solicitar suporte?", a: "Todo o suporte é realizado pelo WhatsApp oficial." },
  { q: "O que fazer quando o acesso apresentar problemas?", a: "Contate o suporte pelo WhatsApp para análise e orientação." },
  { q: "Como entrar em contato?", a: "Pelo WhatsApp oficial ou pela página de Contato." },
];

export const STEPS = [
  { n: "01", title: "ESCOLHA SEU PLANO", desc: "Conheça as opções disponíveis e escolha o período ideal." },
  { n: "02", title: "FALE CONOSCO", desc: "Entre em contato pelo WhatsApp e receba as orientações necessárias." },
  { n: "03", title: "APROVEITE", desc: "Configure um aplicativo compatível e aproveite os conteúdos autorizados disponíveis." },
];