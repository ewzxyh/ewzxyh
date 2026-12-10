import { capturedMedia, tx } from "./helpers"
import type { CaseStudy } from "./types"

export const lotohub: CaseStudy = {
  slug: "lotohub",
  summary: tx(
    "SaaS que reúne o dia a dia de uma lotérica: site com bolões e resultados, WhatsApp automático, redes sociais, gestão de clientes e fechamento de caixa, com prévia do site antes de pagar.",
    "A SaaS that brings a lottery retailer's daily work into one place: a website with pools and results, automated WhatsApp, social media, customer management and cash closing, with a site preview before paying.",
  ),
  seoDescription: tx(
    "Estudo de caso do LotoHub: SaaS multi-tenant em Next.js para lotéricas, com site, bolões, WhatsApp, redes sociais e gestão, alimentado por uma API em Go.",
    "LotoHub case study: a multi-tenant Next.js SaaS for lottery retailers, with website, pools, WhatsApp, social media and management, fed by a Go API.",
  ),
  role: tx("Fundador · produto e engenharia", "Founder · product and engineering"),
  client: tx("Produto da Case, desenvolvido pela Ewzxyh Labs", "A Case product, built by Ewzxyh Labs"),
  period: tx("dez 2024 – atual", "Dec 2024 – present"),
  status: tx("No ar", "Live"),
  platform: tx("SaaS multi-tenant + sites públicos", "Multi-tenant SaaS + public sites"),
  links: [
    { label: "lotohub.com.br", url: "https://lotohub.com.br" },
    { label: tx("Preços e plano", "Pricing and plan (Portuguese)"), url: "https://lotohub.com.br/precos" },
    { label: tx("Dúvidas de lotérica: site, bolões e WhatsApp", "Help center for lottery retailers (Portuguese)"), url: "https://lotohub.com.br/duvidas" },
    { label: tx("LotoHub Marketplace, a vitrine de bolões", "LotoHub Marketplace, the pool showcase"), url: "https://loteriamarketplace.com.br" },
  ],
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Stripe", "OpenAI", "Go", "Docker"],
  challenge: [
    tx(
      "O WhatsApp de uma lotérica vira uma fila de perguntas repetidas: quais bolões há hoje, quanto custa a cota, se o resultado já saiu, até que horas a loja abre. Responder isso o dia inteiro toma o tempo de quem deveria estar vendendo.",
      "A lottery retailer's WhatsApp turns into a queue of repeated questions: which pools are on today, how much a share costs, whether the results are out, how late the store is open. Answering all day takes time away from selling.",
    ),
    tx(
      "As ferramentas para lotérica vêm separadas: uma fecha o caixa, outra faz o site e divulga os bolões, outra atende no WhatsApp e outra cobra por PIX. Quem usa são donos e equipes de lotérica, muitos sem experiência com tecnologia e quase sempre no celular.",
      "Tools for lottery retailers come in separate pieces: one closes the cash register, another builds the site and promotes the pools, another handles WhatsApp and another charges by PIX. The users are retailer owners and staff, many with no technical background and almost always on a phone.",
    ),
  ],
  solution: [
    tx(
      "O LotoHub reúne site, bolões, WhatsApp, redes sociais e gestão em um painel. O dono cria a conta com o código ou o nome da lotérica, recebe um Raio-X grátis e vê a prévia do site na hora. Com o código, os bolões do Marketplace CAIXA entram automaticamente; os do balcão entram por foto. O cliente vê bolões e resultados e chama a lotérica no WhatsApp com a mensagem pronta. A venda continua com a lotérica: o LotoHub não vende apostas nem representa a CAIXA.",
      "LotoHub puts website, pools, WhatsApp, social media and management in one dashboard. The owner signs up with the retailer's code or name, gets a free Raio-X report and sees the site preview right away. With the code, the CAIXA Marketplace pools come in automatically; counter pools come in from a photo. Customers see pools and results and message the retailer on WhatsApp with a ready-made text. The sale stays with the retailer: LotoHub does not sell bets or represent CAIXA.",
    ),
    tx(
      "No dia a dia, o Radar acompanha o catálogo nacional de bolões por uma API própria em Go e mostra o que abrir hoje. O WhatsApp separa as conversas por assunto, responde e cobra a cota por PIX pela CasePay. A gestão de clientes dá um score de 0 a 100, as redes sociais publicam no automático e a Gestão fecha o caixa pela foto do papel do TFL, com o banco sincronizado por Open Finance.",
      "Day to day, the Radar follows the national pool catalog through an in-house Go API and shows what to open today. WhatsApp sorts conversations by topic, replies and charges the share by PIX through CasePay. Customer management gives a 0 to 100 score, social media posts go out automatically and the management area closes the cash register from a photo of the TFL terminal slip, with the bank synced through Open Finance.",
    ),
  ],
  contributions: [
    tx("Produto, onboarding com Raio-X e preço por lote", "Product, onboarding with the Raio-X report and lot-based pricing"),
    tx("Sites multi-tenant com subdomínio, domínio próprio e DNS gerenciado", "Multi-tenant sites with a subdomain, custom domain and managed DNS"),
    tx("Radar dos bolões, do coletor às telas", "Pool Radar, from the collector to the screens"),
    tx("WhatsApp com triagem, fluxos e agente de IA, e o score de clientes", "WhatsApp with triage, flows and an AI agent, plus the customer score"),
    tx("Gestão: caixa por foto, banco por Open Finance, estoque e DRE", "Management: cash closing from a photo, Open Finance banking, stock and income statement"),
    tx("Assinatura e cobrança por uso na Stripe, testes e deploy", "Stripe subscription and usage billing, tests and deployment"),
  ],
  features: [
    {
      title: tx("Site e bolões", "Website and pools"),
      description: tx(
        "O site sai pronto a partir do código ou do nome da lotérica. Os bolões do Marketplace CAIXA entram automaticamente, os do balcão por foto, e o cliente chama no WhatsApp com a mensagem pronta.",
        "The site is ready from the retailer's code or name. CAIXA Marketplace pools come in automatically, counter pools from a photo, and customers open WhatsApp with the message already written.",
      ),
    },
    {
      title: tx("Radar dos bolões", "Pool Radar"),
      description: tx(
        "Grátis para qualquer lotérica. Mostra o tamanho e o preço que mais vendem no estado, a chance de cada bolão esgotar e onde saíram os prêmios.",
        "Free for any retailer. Shows the pool size and price that sell most in the state, each pool's chance of selling out and where the prizes came out.",
      ),
    },
    {
      title: tx("WhatsApp no automático", "WhatsApp on autopilot"),
      description: tx(
        "O ChatCase separa as conversas por assunto, manda o link dos bolões, reserva cotas, envia a cobrança PIX pela CasePay e avisa quem ganhou.",
        "ChatCase sorts conversations by topic, sends the pool link, reserves shares, sends the PIX charge through CasePay and tells winners about their prize.",
      ),
    },
    {
      title: tx("Gestão de clientes", "Customer management"),
      description: tx(
        "Score de 0 a 100 com a chance de compra nos próximos 14 dias, quem chamar agora e a linha do tempo de conversas, pagamentos e visitas ao site.",
        "A 0 to 100 score with the chance of buying in the next 14 days, who to call now and a timeline of conversations, payments and site visits.",
      ),
    },
    {
      title: tx("Redes sociais e Premiômetro", "Social media and Premiômetro"),
      description: tx(
        "Artes de acumulado, bolões e resultados saem automaticamente no Instagram, no Facebook e no WhatsApp. O Premiômetro soma os prêmios que a lotérica já pagou e mostra o total no site.",
        "Artwork for jackpots, pools and results goes out automatically on Instagram, Facebook and WhatsApp. The Premiômetro adds up the prizes the retailer has paid and shows the total on the site.",
      ),
    },
    {
      title: tx("Caixa e banco", "Cash and bank"),
      description: tx(
        "A IA lê a foto do papel do TFL e mostra quanto deve ter na gaveta. Extrato por Open Finance, boletos por foto, estoque, DRE e equipe sem limite de pessoas, cada uma vendo só o que precisa.",
        "AI reads the photo of the TFL terminal slip and shows how much should be in the drawer. Bank statement through Open Finance, bills from a photo, stock, income statement and a team with no headcount limit, each person seeing only what they need.",
      ),
    },
  ],
  engineering: [
    {
      title: tx("Multi-tenant por subdomínio", "Multi-tenant by subdomain"),
      description: tx(
        "Cada lotérica ganha um endereço como minhaloterica.lotohub.com.br, servido pela mesma aplicação Next.js. O domínio próprio só vira o endereço principal depois que o DNS é visto apontando para o LotoHub.",
        "Each retailer gets an address like minhaloterica.lotohub.com.br, served by the same Next.js app. A custom domain only becomes the main address after its DNS is seen pointing to LotoHub.",
      ),
    },
    {
      title: tx("Dados por uma API em Go, com webhook", "Data through a Go API, with a webhook"),
      description: tx(
        "A API que sincroniza o Marketplace CAIXA avisa cada publicação do catálogo por um webhook assinado. O Radar aplica só as mudanças e relê o catálogo inteiro a cada cerca de 10 minutos, para marcar o que saiu da lista e o que esgotou.",
        "The API that syncs the CAIXA Marketplace announces each catalog publication with a signed webhook. The Radar applies only the changes and re-reads the whole catalog about every 10 minutes, to mark what left the list and what sold out.",
      ),
    },
    {
      title: tx("O build é o portão do deploy", "The build is the deploy gate"),
      description: tx(
        "Não há serviço de CI: o Coolify publica cada push na main só se o build passar. O build roda lint, guardas estáticas e testes ao lado do next build, e a suíte completa roda à parte, em um contêiner descartável. Em dezembro de 2026 o repositório tinha 1.624 arquivos de teste e 751 migrações.",
        "There is no CI service: Coolify ships each push to main only if the build passes. The build runs lint, static guards and tests beside next build, and the full suite runs separately in a disposable container. In December 2026 the repository had 1,624 test files and 751 migrations.",
      ),
    },
    {
      title: tx("Banco fechado por padrão", "Database closed by default"),
      description: tx(
        "Todo objeto novo no Postgres nasce sem acesso para o navegador. Cada migração declara o que abre, um teste cobra a declaração e uma rotina confere os privilégios de hora em hora.",
        "Every new Postgres object starts with no access from the browser. Each migration declares what it opens, a test enforces the declaration and a job checks the privileges every hour.",
      ),
    },
    {
      title: tx("Um plano por lotérica", "One plan per retailer"),
      description: tx(
        "Plano Completo a R$ 297 por mês ou R$ 2.970 por ano para quem assinar até 1º de fevereiro de 2027, com o preço travado por 12 meses; depois, R$ 397 ou R$ 3.970. Sem fidelidade, cancelado pelo painel. O uso além do plano entra na fatura, e há um plano grátis com o Radar, o Premiômetro, as artes automáticas e o site no endereço LotoHub.",
        "The Complete Plan costs R$ 297 a month or R$ 2,970 a year for those who subscribe by 1 February 2027, with the price locked for 12 months; after that, R$ 397 or R$ 3,970. No commitment, cancelled from the dashboard. Usage beyond the plan goes on the invoice, and there is a free plan with the Radar, the Premiômetro, automatic artwork and the site on a LotoHub address.",
      ),
    },
  ],
  highlights: [
    { value: "R$ 297", label: tx("por mês por lotérica no Lote 1 (R$ 2.970 no ano)", "per month per retailer in Lot 1 (R$ 2,970 a year)") },
    { value: tx("30 dias grátis", "30 days free"), label: tx("sem cartão, para as 30 primeiras lotéricas", "no card, for the first 30 retailers") },
    { value: "27", label: tx("itens no Plano Completo, do site ao caixa", "items in the Complete Plan, from website to cash closing") },
    { value: tx("142.734", "142,734"), label: tx("bolões de 8.742 lotéricas ao vivo no Radar em 10 dez 2026", "pools from 8,742 retailers live on the Radar on 10 Dec 2026") },
  ],
  media: capturedMedia("lotohub", "LotoHub", 13830),
}
