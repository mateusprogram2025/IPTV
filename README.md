# IPTV Play Brasil

Site institucional do IPTV Play Brasil, construído com Next.js, React, TypeScript, Tailwind CSS e Framer Motion.

## Estado atual

O projeto está na fase de site institucional / landing page. A navegação apresenta o serviço, informações, planos divulgados e canais de atendimento.

**O site ainda não possui loja virtual, carrinho, checkout, processamento de pagamentos, cadastro de clientes ou painel administrativo.** As chamadas comerciais atuais direcionam o visitante para o WhatsApp.

## Tecnologias

- Next.js 16 com App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Executar localmente

Requer uma versão compatível do Node.js e npm.

```bash
npm install
npm run dev
```

A aplicação de desenvolvimento fica disponível em http://localhost:3000.

## Comandos úteis

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Organização

- `app/`: rotas, páginas institucionais, metadados e estilos globais.
- `components/layout/`: cabeçalho, rodapé e elementos persistentes.
- `components/pages/`: estruturas reutilizáveis de páginas.
- `components/sections/`: seções da landing page.
- `components/ui/`: componentes visuais reutilizáveis.
- `lib/config.ts`: informações de marca, navegação, perguntas e planos atualmente divulgados.
- `public/`: imagens, marcas e arquivos estáticos.

## Direção futura: evolução para e-commerce

A evolução para uma loja virtual deve acontecer em etapas, sem misturar a apresentação institucional com as operações de venda.

1. **Catálogo:** produtos/serviços, descrições, categorias, imagens, disponibilidade e preços em uma fonte de dados própria.
2. **Experiência de compra:** páginas de detalhe, busca, filtros, carrinho e resumo do pedido.
3. **Checkout:** identificação do comprador, endereço quando necessário, cálculo de valores e integração com um provedor de pagamento.
4. **Pedidos:** confirmação de pagamento por webhook validado no servidor, histórico e status dos pedidos.
5. **Administração:** painel protegido para gerenciar catálogo, preços, estoque/disponibilidade e pedidos.
6. **Operação e conformidade:** segurança, privacidade, atendimento, política de entrega, cancelamento e reembolso alinhados ao funcionamento real da loja.

### Princípios para a implementação

- Não armazenar chaves secretas no código do navegador ou no Git.
- Validar preços e pedidos no servidor; nunca confiar no total enviado pelo cliente.
- Confirmar pagamentos por eventos assinados/verificados do provedor.
- Persistir pedidos e estados de pagamento em banco de dados.
- Definir autenticação e autorização para funções administrativas.
- Comercializar somente produtos, serviços ou conteúdos que a empresa esteja autorizada a oferecer.

O provedor de pagamento, o banco de dados, a forma de entrega/ativação e as regras comerciais serão definidos antes da implementação do checkout.

## Publicação

O repositório usa a branch `main`. Antes de publicar uma alteração, confira o diff, execute lint/build localmente e faça o push somente depois de verificar os resultados.
