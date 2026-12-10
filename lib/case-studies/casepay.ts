import { capturedMedia, tx } from "./helpers"
import type { CaseStudy } from "./types"

export const casepay: CaseStudy = {
  slug: "casepay",
  summary: tx(
    "PIX direto na conta da lotérica, com confirmação automática, CRM, bolões, fiado e avisos no WhatsApp em um só fluxo.",
    "PIX straight into the lottery retailer's own bank account, with automatic confirmation, a CRM, pools, store credit and WhatsApp notices in one flow.",
  ),
  seoDescription: tx(
    "Estudo de caso da CasePay: PIX direto na conta da lotérica com confirmação automática, CRM, bolões, fiado e WhatsApp, em Next.js, Supabase e Expo.",
    "CasePay case study: PIX into a lottery retailer's own bank account with automatic confirmation, a CRM, pools and WhatsApp, on Next.js, Supabase and Expo.",
  ),
  role: tx("Cofundador · produto e engenharia", "Co-founder · product and engineering"),
  client: tx("Produto próprio, com sócios", "Own product, with partners"),
  period: tx("nov 2025 – atual", "Nov 2025 – present"),
  status: tx("No ar", "Live"),
  platform: tx("App web, app para iOS e Android e site", "Web app, iOS and Android app and website"),
  links: [
    { label: "casepay.com.br", url: "https://casepay.com.br" },
    { label: tx("Dúvidas de lotérica sobre PIX", "Help center for lottery retailers (Portuguese)"), url: "https://casepay.com.br/duvidas" },
    { label: tx("Documentação do painel e da API", "Panel and API documentation (Portuguese)"), url: "https://meu.casepay.com.br/docs" },
    { label: tx("App para iPhone e iPad", "iPhone and iPad app"), url: "https://apps.apple.com/br/app/casepay/id6837156646" },
    { label: tx("App para Android", "Android app"), url: "https://play.google.com/store/apps/details?id=br.com.casepay.app" },
  ],
  stack: ["Next.js", "TypeScript", "Supabase", "Stripe", "Expo", "Vite", "GSAP", "Coolify"],
  challenge: [
    tx(
      "Na lotérica, cobrar por PIX ainda significa conferir extrato, procurar quem pagou e avisar o cliente à mão. O histórico de cada cliente fica espalhado entre o WhatsApp, o caderno e a memória da equipe.",
      "At a lottery retailer, taking PIX payments still means checking statements, finding who paid and notifying customers by hand. Each customer's history is scattered across WhatsApp, notebooks and the team's memory.",
    ),
    tx(
      "A cota de bolão, o fiado e o aviso de prêmio são rotinas do balcão que um sistema de cobrança comum não cobre.",
      "Pool shares, fiado (store credit) and prize notices are counter routines that an ordinary payment system does not cover.",
    ),
  ],
  solution: [
    tx(
      "A lotérica conecta a própria conta no banco e a CasePay gera o PIX Copia e Cola ou o QR Code. O pagamento é confirmado automaticamente, o cliente recebe o aviso e o CRM guarda o histórico. O dinheiro cai direto na conta da lotérica: a CasePay não guarda nem movimenta o valor e não cobra taxa por PIX.",
      "The retailer connects its own bank account and CasePay creates the PIX Copia e Cola code or the QR code. Payment is confirmed automatically, the customer is notified and the CRM keeps the history. The money lands straight in the retailer's account: CasePay never holds or moves it and charges no fee per PIX.",
    ),
    tx(
      "Em volta da cobrança ficam as rotinas do balcão: cotas de bolão vendidas no PIX, fiado com lembrete no WhatsApp, aviso de prêmio, transações por atendente e o caixa do dia. O app para iPhone e Android usa o mesmo backend. Há integrações com LotoHub e DouraSoft, e uma API v1 com webhooks, que o ChatCase usa para cobrar pelo chat.",
      "Around the charge sit the counter routines: pool shares sold by PIX, store credit with a WhatsApp reminder, prize notices, transactions per agent and the day's cash total. The iPhone and Android app runs on the same backend. There are integrations with LotoHub and DouraSoft, and a v1 API with webhooks, which ChatCase uses to charge inside the chat.",
    ),
  ],
  contributions: [
    tx("Cofundação e decisões de produto", "Co-founding and product decisions"),
    tx("A primeira versão em Laravel e a atual em Next.js", "The first version in Laravel and the current one in Next.js"),
    tx(
      "Núcleo de pagamentos: Sicoob, Cora, mais seis bancos e cinco gateways no mesmo código",
      "Payments core: Sicoob, Cora, six more banks and five gateways on the same code",
    ),
    tx(
      "Painel da lotérica: cobrança, CRM, bolões, fiado, transações e caixa",
      "Retailer panel: charges, CRM, pools, store credit, transactions and cash total",
    ),
    tx(
      "WhatsApp, e-mail e IA que lê a foto do bolão e dá o assunto de cada mensagem",
      "WhatsApp, email and AI that reads the pool photo and labels each message's subject",
    ),
    tx("App para iOS e Android em Expo, sobre o mesmo backend", "iOS and Android app in Expo, on the same backend"),
    tx(
      "API v1 com webhooks e sandbox, documentação pública e site",
      "v1 API with webhooks and a sandbox, public documentation and the website",
    ),
  ],
  features: [
    {
      title: tx("PIX direto na conta", "PIX straight into the account"),
      description: tx(
        "PIX Copia e Cola e QR Code na conta da lotérica no Sicoob ou na Cora, com confirmação automática e sem taxa por PIX na CasePay.",
        "PIX Copia e Cola and QR code into the retailer's Sicoob or Cora account, confirmed automatically and with no CasePay fee per PIX.",
      ),
    },
    {
      title: tx("Página de pagamento com a marca", "Branded payment page"),
      description: tx(
        "O cliente paga numa página com as cores, o logo e o domínio da lotérica, como pix.sualoterica.com.br.",
        "Customers pay on a page with the retailer's colours, logo and domain, such as pix.sualoterica.com.br.",
      ),
    },
    {
      title: tx("Bolões e fiado", "Pools and store credit"),
      description: tx(
        "Cota de bolão vendida no PIX, com a foto do bolão lida por IA, e fiado com PIX e lembrete automático.",
        "Pool shares sold by PIX, with the pool photo read by AI, and store credit with a PIX charge and an automatic reminder.",
      ),
    },
    {
      title: tx("CRM e WhatsApp", "CRM and WhatsApp"),
      description: tx(
        "Histórico por cliente e avisos automáticos pelo número da lotérica: PIX recebido, lembrete do fiado, comprovante da cota, resultado do bolão e prêmio. São 5 números grátis, somando LotoHub e CasePay.",
        "A history per customer and automatic notices from the retailer's own number: PIX received, store credit reminder, share receipt, pool result and prize. Five numbers are free, counting LotoHub and CasePay together.",
      ),
    },
    {
      title: tx("Transações e caixa", "Transactions and cash total"),
      description: tx(
        "Cada PIX com a situação e quem cobrou, e o caixa do dia somado até a hora do fechamento.",
        "Every PIX with its status and who charged it, and the day's cash total summed up to closing time.",
      ),
    },
    {
      title: tx("App, API e webhooks", "App, API and webhooks"),
      description: tx(
        "App para iPhone e Android, API v1, webhooks e sandbox com chave de teste para integrar outros sistemas.",
        "An iPhone and Android app, a v1 API, webhooks and a sandbox with a test key for integrating other systems.",
      ),
    },
  ],
  engineering: [
    {
      title: tx("Um núcleo para 13 provedores", "One core for 13 providers"),
      description: tx(
        "Sicoob, Cora, Itaú, Banco do Brasil, Santander, Sicredi, Bradesco e Inter por conexão direta, mais AbacatePay, Stripe, Woovi, Mercado Pago e Asaas. Um manifesto diz o que cada um aceita, uma máquina de estados valida cada transição e a baixa passa por um único ponto.",
        "Sicoob, Cora, Itaú, Banco do Brasil, Santander, Sicredi, Bradesco and Inter by direct connection, plus AbacatePay, Stripe, Woovi, Mercado Pago and Asaas. A manifest says what each one accepts, a state machine validates every transition and settlement goes through a single point.",
      ),
    },
    {
      title: tx("O dinheiro não passa pela CasePay", "The money never passes through CasePay"),
      description: tx(
        "A conta no banco é do cliente. A credencial fica criptografada no servidor, cada operação financeira usa chave de idempotência e todo webhook tem a origem validada antes de mudar um estado.",
        "The bank account belongs to the customer. The credential stays encrypted on the server, every financial operation uses an idempotency key and every webhook has its origin validated before it changes a state.",
      ),
    },
    {
      title: tx("Lotéricas e empresas no mesmo código", "Lottery retailers and businesses on the same code"),
      description: tx(
        "As duas verticais usam o mesmo código, o mesmo banco de dados e o mesmo núcleo de pagamentos. O endereço de acesso decide qual delas o painel mostra.",
        "Both verticals use the same code, the same database and the same payments core. The address the user signs in at decides which one the panel shows.",
      ),
    },
    {
      title: tx("Testes no caminho do deploy", "Tests in the deploy path"),
      description: tx(
        "O script de build roda testes antes de compilar e o Coolify publica cada push. Se o build falha, a versão anterior continua no ar. O repositório tem 615 arquivos de teste.",
        "The build script runs tests before compiling and Coolify deploys every push. If the build fails, the previous version stays up. The repository has 615 test files.",
      ),
    },
    {
      title: tx("Site, painel e app separados", "Website, panel and app kept apart"),
      description: tx(
        "O site é um projeto em React e Vite, com as páginas geradas no build e animações em GSAP. O painel é um app Next.js com Supabase, e o app de celular é feito em Expo.",
        "The website is a React and Vite project, with pages generated at build time and GSAP animations. The panel is a Next.js app on Supabase, and the phone app is built with Expo.",
      ),
    },
  ],
  highlights: [
    { value: "R$ 0", label: tx("de taxa por PIX na CasePay", "CasePay fee per PIX") },
    { value: "13", label: tx("provedores de pagamento: 8 bancos e 5 gateways", "payment providers: 8 banks and 5 gateways") },
    { value: "R$ 179", label: tx("por mês no plano Pro, ou R$ 999 por ano", "per month on the Pro plan, or R$ 999 a year") },
    { value: "5", label: tx("números de WhatsApp grátis, somando LotoHub e CasePay", "free WhatsApp numbers, counting LotoHub and CasePay together") },
  ],
  media: capturedMedia("casepay", "CasePay", 15623),
}
