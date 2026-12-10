// Portfolio facts shared by the page and by everything generated for crawlers and agents
// (markdown twins, llms.txt, JSON-LD). Plain data: no JSX, no "use client".

import type { DocLocale } from "./site"
import type { Locale, TranslationKey } from "./translations"

// Text that reads the same in every language is a plain string; anything else is written in Portuguese and English.
// The other languages are translations of the English text: server code resolves them with lib/content-i18n.ts before
// anything reaches the browser, and what is not translated yet shows the English text.
export type Text = string | Record<DocLocale, string>

export function localize(text: Text, locale: Locale) {
  return typeof text === "string" ? text : (text[locale as DocLocale] ?? text["en-US"])
}

// ---------- Periods ----------

// Months are "YYYY-MM". `to: "present"` marks something still running; without `to` it is a single date.
type Month = `${number}-${number}`

export interface Period {
  from: Month
  to?: Month | "present"
}

const monthNames: Record<DocLocale, string[]> = {
  "pt-BR": ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
  "en-US": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
}

function formatMonth(value: Month, locale: Locale) {
  const [year, month] = value.split("-")
  const names = monthNames[locale as DocLocale]
  if (names) return `${names[Number(month) - 1]} ${year}`
  return new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", timeZone: "UTC" }).format(new Date(Date.UTC(Number(year), Number(month) - 1, 1)))
}

const present: Record<Locale, string> = { "pt-BR": "atual", "en-US": "Present", es: "actualidad", "zh-CN": "至今", ja: "現在" }

export function formatPeriod(period: Period, locale: Locale) {
  const start = formatMonth(period.from, locale)
  if (!period.to) return start
  const end = period.to === "present" ? present[locale] : formatMonth(period.to, locale)
  return `${start} – ${end}`
}

// ---------- Tags (chips under jobs, each with a one-line tooltip) ----------

interface TagInfo {
  label: Text
  description: Record<DocLocale, string>
}

const tagCatalog = {
  // Languages and frameworks
  nextjs: { label: "Next.js", description: { "pt-BR": "Framework React para aplicações de produção", "en-US": "React framework for production apps" } },
  react: { label: "React", description: { "pt-BR": "Biblioteca JavaScript para interfaces", "en-US": "JavaScript library for user interfaces" } },
  typescript: { label: "TypeScript", description: { "pt-BR": "JavaScript tipado para apps escaláveis", "en-US": "Typed JavaScript for scalable apps" } },
  javascript: { label: "JavaScript", description: { "pt-BR": "A linguagem de programação da web", "en-US": "The programming language of the web" } },
  laravel: { label: "Laravel", description: { "pt-BR": "Framework PHP para aplicações web", "en-US": "PHP framework for web applications" } },
  go: { label: "Go", description: { "pt-BR": "Linguagem compilada para APIs e workers", "en-US": "Compiled language for APIs and workers" } },
  gsap: { label: "GSAP", description: { "pt-BR": "Biblioteca de animação profissional", "en-US": "Professional-grade animation library" } },
  webgl: { label: "WebGL", description: { "pt-BR": "Gráficos acelerados pela GPU no navegador", "en-US": "GPU-accelerated graphics in the browser" } },

  // Back end, data and infrastructure
  restApis: { label: { "pt-BR": "APIs REST", "en-US": "REST APIs" }, description: { "pt-BR": "Integração entre sistemas por HTTP", "en-US": "Connecting systems over HTTP" } },
  postgresql: { label: "PostgreSQL", description: { "pt-BR": "Banco de dados relacional open-source", "en-US": "Open-source relational database" } },
  appSecurity: { label: { "pt-BR": "Segurança de aplicações", "en-US": "Application security" }, description: { "pt-BR": "Boas práticas de segurança em aplicações web", "en-US": "Security practices for web applications" } },

  // Payments, WhatsApp and marketing
  pix: { label: "PIX", description: { "pt-BR": "Pagamento instantâneo do Banco Central", "en-US": "Brazil's instant payment system" } },
  payments: { label: { "pt-BR": "Pagamentos", "en-US": "Payments" }, description: { "pt-BR": "Cobrança, confirmação e conciliação", "en-US": "Charging, confirmation and reconciliation" } },
  crm: { label: "CRM", description: { "pt-BR": "Histórico e relacionamento com clientes", "en-US": "Customer history and relationships" } },
  whatsappApi: { label: "WhatsApp Business API", description: { "pt-BR": "API oficial da Meta para o WhatsApp", "en-US": "Meta's official WhatsApp API" } },
  googleAds: { label: "Google Ads", description: { "pt-BR": "Campanhas e conversões no Google", "en-US": "Campaigns and conversions on Google" } },
  ecommerce: { label: "E-commerce", description: { "pt-BR": "Vendas e operação on-line", "en-US": "Online sales and operations" } },
  marketing: { label: "Marketing", description: { "pt-BR": "Divulgação de produtos e serviços", "en-US": "Promoting products and services" } },
  salesManagement: { label: { "pt-BR": "Gestão de vendas", "en-US": "Sales management" }, description: { "pt-BR": "Estratégia e operação de vendas", "en-US": "Sales strategy and operations" } },
  wordpress: { label: "WordPress", description: { "pt-BR": "Sites e lojas em WordPress", "en-US": "WordPress sites and stores" } },

  // Product, design and ways of working
  saas: { label: "SaaS", description: { "pt-BR": "Software vendido como serviço", "en-US": "Software as a service" } },
  productEngineering: { label: "Product Engineering", description: { "pt-BR": "Engenharia com mentalidade de produto", "en-US": "Engineering with a product mindset" } },
  productDevelopment: { label: { "pt-BR": "Desenvolvimento de produtos", "en-US": "Product development" }, description: { "pt-BR": "Da ideia ao produto em operação", "en-US": "From an idea to a product in operation" } },
  softwareDevelopment: { label: { "pt-BR": "Desenvolvimento de software", "en-US": "Software development" }, description: { "pt-BR": "Sistemas construídos sob medida", "en-US": "Custom-built software" } },
  fullStack: { label: { "pt-BR": "Desenvolvimento full-stack", "en-US": "Full-stack development" }, description: { "pt-BR": "Do banco de dados à interface", "en-US": "From the database to the interface" } },
  webApps: { label: { "pt-BR": "Aplicações web", "en-US": "Web applications" }, description: { "pt-BR": "Sistemas que rodam no navegador", "en-US": "Software that runs in the browser" } },
  teamLeadership: { label: { "pt-BR": "Liderança de equipe", "en-US": "Team leadership" }, description: { "pt-BR": "Coordenação de times de desenvolvimento", "en-US": "Leading development teams" } },
  techManagement: { label: { "pt-BR": "Gestão de tecnologia", "en-US": "Technology management" }, description: { "pt-BR": "Escolha de stack e decisões técnicas", "en-US": "Choosing the stack and making technical calls" } },
  itConsulting: { label: { "pt-BR": "Consultoria de TI", "en-US": "IT consulting" }, description: { "pt-BR": "Diagnóstico e orientação técnica", "en-US": "Technical diagnosis and advice" } },
  entrepreneurship: { label: { "pt-BR": "Empreendedorismo", "en-US": "Entrepreneurship" }, description: { "pt-BR": "Criar e escalar negócios", "en-US": "Building and scaling businesses" } },
  automation: { label: { "pt-BR": "Automação", "en-US": "Automation" }, description: { "pt-BR": "Tarefas repetitivas feitas por sistemas", "en-US": "Repetitive tasks handled by software" } },
  processAutomation: { label: { "pt-BR": "Automação de processos", "en-US": "Process automation" }, description: { "pt-BR": "Fluxos que substituem trabalho manual", "en-US": "Workflows that replace manual work" } },
  imageProcessing: { label: { "pt-BR": "Processamento de imagem", "en-US": "Image processing" }, description: { "pt-BR": "Manipulação de imagens por código", "en-US": "Manipulating images in code" } },
  imageGeneration: { label: { "pt-BR": "Geração de imagens", "en-US": "Image generation" }, description: { "pt-BR": "Artes geradas automaticamente", "en-US": "Automatically generated artwork" } },
  design: { label: "Design", description: { "pt-BR": "Design visual e de experiência", "en-US": "Visual and experience design" } },
  uxDesign: { label: { "pt-BR": "Design de UX", "en-US": "UX design" }, description: { "pt-BR": "Experiência do usuário", "en-US": "User experience" } },
  graphicDesign: { label: { "pt-BR": "Design gráfico", "en-US": "Graphic design" }, description: { "pt-BR": "Comunicação visual", "en-US": "Visual communication" } },
  webDesign: { label: "Web design", description: { "pt-BR": "Layout e visual de sites", "en-US": "Website layout and visuals" } },
} satisfies Record<string, TagInfo>

export type TagId = keyof typeof tagCatalog

export function tagLabel(id: TagId, locale: Locale) {
  return localize(tagCatalog[id].label, locale)
}

export function tagDescription(id: TagId, locale: DocLocale) {
  return tagCatalog[id].description[locale]
}

// ---------- Experience and education ----------

export const employmentTypes = {
  "self-employed": { "pt-BR": "Autônomo", "en-US": "Self-employed" },
  freelance: { "pt-BR": "Freelance", "en-US": "Freelance" },
} satisfies Record<string, Record<DocLocale, string>>

export const workplaces = {
  remote: { "pt-BR": "Remoto", "en-US": "Remote" },
} satisfies Record<string, Record<DocLocale, string>>

export interface ExperienceItem {
  company: string
  roleKey: TranslationKey
  descKey: TranslationKey
  period: Period
  workplace: keyof typeof workplaces
  type: keyof typeof employmentTypes
  tags: TagId[]
  // A transparent mark in its own colours and the tile behind it: a wash of the brand's colour, or the brand's solid.
  logo?: string
  logoBg?: string
  // Project pages (ids in `projects`) that came out of this role.
  projects?: string[]
}

export type EducationStatus = "in-progress" | "upcoming"

export const educationStatusKeys: Record<EducationStatus, TranslationKey> = {
  "in-progress": "experience.status.inProgress",
  upcoming: "experience.status.upcoming",
}

export interface EducationItem {
  institution: string
  degreeKey: TranslationKey
  period: Period
  location: Text
  status?: EducationStatus
  logo?: string
  logoBg?: string
}

// The studio first, then the products and roles by relevance; every role is still running.
export const workExperience: ExperienceItem[] = [
  {
    company: "Ewzxyh Labs",
    roleKey: "experience.ewzxyh.role",
    descKey: "experience.ewzxyh.desc",
    period: { from: "2021-01", to: "present" },
    workplace: "remote",
    type: "self-employed",
    tags: ["productDevelopment", "softwareDevelopment", "fullStack", "nextjs", "react", "javascript", "postgresql", "restApis", "webApps", "webgl", "design", "uxDesign", "webDesign", "itConsulting"],
    logo: "/ewzxyh-icon-white.svg",
    logoBg: "#0c0a09",
    projects: ["grapnel", "grapnel-agentes", "openbot", "loteria-amazonas", "lorenzpay"],
  },
  {
    company: "CasePay",
    roleKey: "experience.casepay.role",
    descKey: "experience.casepay.desc",
    period: { from: "2025-11", to: "present" },
    workplace: "remote",
    type: "self-employed",
    tags: ["nextjs", "pix", "payments", "crm", "restApis", "appSecurity", "laravel", "entrepreneurship"],
    logo: "/empresas/casepay.svg",
    logoBg: "#eef5e9",
    projects: ["casepay", "casepay-empresas"],
  },
  {
    company: "Case Agência Digital",
    roleKey: "experience.case.role",
    descKey: "experience.case.desc",
    period: { from: "2024-02", to: "present" },
    workplace: "remote",
    type: "freelance",
    tags: ["nextjs", "typescript", "react", "laravel", "restApis", "whatsappApi", "googleAds", "saas", "fullStack", "teamLeadership", "webgl", "gsap", "postgresql", "productDevelopment"],
    logo: "/empresas/case.svg",
    logoBg: "#fff1e5",
    projects: ["casezap", "chatcase", "case-agencia", "loteria-caseshop", "caseshop"],
  },
  {
    company: "LotoHub",
    roleKey: "experience.lotohub.role",
    descKey: "experience.lotohub.desc",
    period: { from: "2024-12", to: "present" },
    workplace: "remote",
    type: "self-employed",
    tags: ["saas", "productEngineering", "productDevelopment", "nextjs", "typescript", "go", "restApis", "ecommerce", "softwareDevelopment"],
    logo: "/empresas/lotohub.svg",
    logoBg: "#eaedff",
    projects: ["lotohub", "marketplace-api", "lotohub-marketplace"],
  },
  {
    company: "SELOESGO",
    roleKey: "experience.seloesgo.role",
    descKey: "experience.seloesgo.desc",
    period: { from: "2021-09", to: "present" },
    workplace: "remote",
    type: "freelance",
    tags: ["productEngineering", "processAutomation", "imageGeneration", "imageProcessing", "nextjs", "restApis", "whatsappApi", "postgresql", "design"],
    logo: "/empresas/seloesgo.png",
    logoBg: "#e3f1f8",
    projects: ["seloesgo"],
  },
  {
    company: "Loteria Amazonas",
    roleKey: "experience.loteria.role",
    descKey: "experience.loteria.desc",
    period: { from: "2024-12", to: "present" },
    workplace: "remote",
    type: "freelance",
    tags: ["nextjs", "ecommerce", "automation", "googleAds", "techManagement"],
    logo: "/empresas/rainha.png",
    logoBg: "#fbf2dc",
    projects: ["loteria-amazonas"],
  },
  {
    company: "Lovtok",
    roleKey: "experience.lovtok.role",
    descKey: "experience.lovtok.desc",
    period: { from: "2021-07", to: "present" },
    workplace: "remote",
    type: "self-employed",
    tags: ["ecommerce", "wordpress", "googleAds", "marketing", "uxDesign", "graphicDesign", "salesManagement", "entrepreneurship"],
    logo: "/empresas/lovtok.png",
    logoBg: "#dc447c",
  },
]

// Higher education only. A portfolio is not a résumé: schools and online course certificates stay on LinkedIn, where
// recruiters look for them, and the page stays about the work.
export const education: EducationItem[] = [
  {
    institution: "New Brunswick Community College (NBCC)",
    degreeKey: "experience.edu.nbcc",
    period: { from: "2026-09", to: "2028-05" },
    location: { "pt-BR": "Canadá", "en-US": "Canada" },
    status: "in-progress",
    logo: "/estudo/nbcc.png",
    logoBg: "#e6f1f4",
  },
  {
    institution: "PUC Goiás",
    degreeKey: "experience.edu.puc",
    period: { from: "2021-02", to: "2024-12" },
    location: { "pt-BR": "Brasil", "en-US": "Brazil" },
    logo: "/estudo/puc.png",
    logoBg: "#3c54ac",
  },
]

// ---------- Projects ----------

export interface Project {
  id: string
  title: Text
  // What it is and what Enzo's part was, printed above the title ("SaaS · Founder").
  kind: Text
  context: Text
  description: Text
  tags: Text[]
  url?: string
  // Shown instead of a link when there is no public page.
  note?: Text
}

// "https://api.example.com/docs/" -> "api.example.com/docs"
export function projectHost(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "")
}

export const projects: Project[] = [
  {
    id: "grapnel",
    title: "Grapnel",
    kind: "SaaS",
    context: { "pt-BR": "Produto próprio", "en-US": "Own product" },
    description: {
      "pt-BR":
        "Um link que distribui os contatos das campanhas entre os vendedores no WhatsApp. Conecta os números por QR Code, mostra cliques e conversas por campanha e avisa por e-mail quando um número desconecta.",
      "en-US":
        "One link that spreads campaign contacts across a sales team on WhatsApp. It connects numbers by QR code, shows clicks and conversations per campaign and sends an email when a number disconnects.",
    },
    tags: ["Next.js", "Stripe", "WhatsApp", { "pt-BR": "API e webhooks", "en-US": "API and webhooks" }],
    url: "https://grapnel.com.br",
  },
  {
    // The AI-agent product at bot.grapnel.com.br, on the same API as Grapnel.
    id: "grapnel-agentes",
    title: { "pt-BR": "Grapnel para agentes", "en-US": "Grapnel for agents" },
    kind: { "pt-BR": "API e MCP", "en-US": "API and MCP" },
    context: { "pt-BR": "Produto próprio", "en-US": "Own product" },
    description: {
      "pt-BR":
        "Conecta um WhatsApp por QR Code a um agente de IA, por MCP ou API HTTP. O agente lê conversas e grupos, responde e envia PDF, áudio e localização, com chaves de permissões limitadas, webhooks assinados e preço por número, não por mensagem.",
      "en-US":
        "Connects a WhatsApp number to an AI agent by QR code, over MCP or an HTTP API. The agent reads chats and groups, replies and sends PDFs, audio and locations, with scoped keys, signed webhooks and pricing per number, not per message.",
    },
    tags: ["Next.js", "MCP", "Webhooks", "Stripe"],
    url: "https://bot.grapnel.com.br",
  },
  {
    // The server and the agents behind the three products. OpenBot is Nightly Labs' product; Enzo runs it.
    id: "openbot",
    title: { "pt-BR": "OpenBot e operação", "en-US": "OpenBot and operations" },
    kind: { "pt-BR": "Infraestrutura e IA", "en-US": "Infrastructure and AI" },
    context: "Ewzxyh Labs",
    description: {
      "pt-BR":
        "O servidor que roda a CasePay, o LotoHub e a Grapnel: deploy a cada push, checagens agendadas, alertas no WhatsApp, backups testados e 35 agentes de IA no OpenBot, do atendimento à produção de vídeos.",
      "en-US":
        "The server that runs CasePay, LotoHub and Grapnel: a deploy on every push, scheduled checks, WhatsApp alerts, tested backups and 35 AI agents on OpenBot, from customer service to video production.",
    },
    tags: ["OpenBot", "Coolify", "Docker", "GlitchTip"],
  },
  {
    id: "lotohub",
    title: "LotoHub",
    kind: "SaaS",
    context: { "pt-BR": "Fundador", "en-US": "Founder" },
    description: {
      "pt-BR":
        "Tudo da lotérica em um lugar: site com bolões e resultados, WhatsApp que atende e cobra por PIX, redes sociais no automático, gestão de clientes com score e fechamento de caixa por foto. Os bolões entram pelo Marketplace CAIXA ou por foto, e o Radar mostra quais abrir.",
      "en-US":
        "Everything a lottery retailer runs, in one place: a website with pools and results, WhatsApp that replies and charges by PIX, automated social media, customer management with a score and cash closing from a photo. Pools come in from the CAIXA Marketplace or a photo, and the Radar shows which ones to open.",
    },
    tags: ["Next.js", "Supabase", "Stripe", "Multi-tenant"],
    url: "https://lotohub.com.br",
  },
  {
    // LotoHub API at api.lotohub.com.br (it was api.loteriamarketplace.com.br/agencia until November 2026).
    id: "marketplace-api",
    title: "LotoHub API",
    kind: { "pt-BR": "Painel e API", "en-US": "Panel and API" },
    context: "LotoHub",
    description: {
      "pt-BR":
        "Painel e API para lotéricas acompanharem os bolões das suas ULs no marketplace da CAIXA, do primeiro registro ao resultado oficial, com o histórico guardado depois que o bolão sai da lista. Entrada por código no e-mail, chaves de API com validade, feed de alterações por cursor e cobrança por UL na Stripe.",
      "en-US":
        "A panel and API for lottery retailers to follow their units' pools on CAIXA's marketplace, from the first record to the official result, with the history kept after a pool leaves the list. E-mail code sign-in, API keys with expiry, a cursor feed of changes and per-unit billing on Stripe.",
    },
    tags: ["Go", "SQLite", "React", { "pt-BR": "API REST", "en-US": "REST API" }, "Stripe"],
    url: "https://api.lotohub.com.br",
  },
  {
    // The public storefront of the LotoHub ecosystem.
    id: "lotohub-marketplace",
    title: "LotoHub Marketplace",
    kind: { "pt-BR": "Vitrine de bolões", "en-US": "Pool storefront" },
    context: "LotoHub",
    description: {
      "pt-BR":
        "Vitrine pública que reúne os bolões de lotéricas com prêmio, chances e preço da cota lado a lado. O apostador escolhe ali e paga no Loterias Online, o site oficial da CAIXA, ou direto com a lotérica; a vitrine não vende cotas nem recebe pagamentos.",
      "en-US":
        "A public storefront that gathers lottery retailers' pools with prize, odds and share price side by side. Buyers choose there and pay on Loterias Online, CAIXA's official site, or directly with the retailer; the storefront sells no shares and takes no payments.",
    },
    tags: ["Next.js", "Tailwind CSS", "Supabase", "MCP"],
    url: "https://loteriamarketplace.com.br",
  },
  {
    id: "casepay",
    title: "CasePay",
    kind: { "pt-BR": "Pagamentos e CRM", "en-US": "Payments and CRM" },
    context: { "pt-BR": "Cofundador", "en-US": "Co-founder" },
    description: {
      "pt-BR":
        "PIX direto na conta da lotérica, CRM e aviso ao cliente em um só fluxo: a cobrança PIX Copia e Cola sai em segundos, o pagamento é confirmado automaticamente, o cliente é avisado por e-mail ou WhatsApp e o CRM guarda o histórico. Inclui bolões, fiado, caixa do dia e app para iOS e Android.",
      "en-US":
        "PIX straight into the lottery retailer's bank account, a CRM and customer notices in one flow: the PIX charge is ready in seconds, payment is confirmed automatically, the customer is notified by email or WhatsApp and the CRM keeps the history. Includes pools, store credit, the day's cash total and an iOS and Android app.",
    },
    tags: ["Next.js", "PIX", "CRM", { "pt-BR": "Notificações", "en-US": "Notifications" }],
    url: "https://casepay.com.br",
  },
  {
    // The same platform for small businesses, at empresas.casepay.com.br.
    id: "casepay-empresas",
    title: "CasePay Empresas",
    kind: { "pt-BR": "Pagamentos e checkout", "en-US": "Payments and checkout" },
    context: "CasePay",
    description: {
      "pt-BR":
        "A CasePay para pequenas empresas, MEIs e autônomos: PIX direto na conta do Sicoob ou da Cora com baixa automática, gateways para cartão e boleto, produtos com checkout, links de pagamento, CRM, WhatsApp e e-mail no domínio da empresa, num painel só.",
      "en-US":
        "CasePay for small businesses, sole proprietors (MEIs) and the self-employed: PIX straight into a Sicoob or Cora account with automatic confirmation, gateways for cards and boleto, products with checkout, payment links, a CRM, WhatsApp and email on the company's own domain, in one panel.",
    },
    tags: ["Next.js", "PIX", "Checkout", "Gateways"],
    url: "https://empresas.casepay.com.br",
  },
  {
    id: "seloesgo",
    title: "SELOESGO",
    kind: { "pt-BR": "Pedidos e automação", "en-US": "Orders and automation" },
    context: "SELOESGO",
    description: {
      "pt-BR":
        "Página onde o lotérico de Goiás pede material de divulgação em 4 passos, paga por PIX copia e cola e envia o comprovante pelo WhatsApp, com painel para conferir pagamentos e retiradas. Antes dela, uma automação integrada à ConectaLot passou a gerar e distribuir as artes de mais de 630 lotéricas.",
      "en-US":
        "The page where lottery retailers in Goiás order promotional material in 4 steps, pay with a PIX copy-and-paste code and send the receipt on WhatsApp, with a panel to check payments and pickups. Before it, an automation on ConectaLot's data started generating and distributing artwork for more than 630 retailers.",
    },
    tags: ["Bun", "SQLite", "PIX", { "pt-BR": "Automação", "en-US": "Automation" }],
    url: "https://seloesgo.loteriaamazonas.com.br",
  },
  {
    id: "casezap",
    title: "CaseZap",
    kind: "SaaS",
    context: "Case",
    description: {
      "pt-BR":
        "Gerenciador de instâncias e links de WhatsApp para os clientes da ChatCase: painel, análises de cliques, leads e cobrança por PIX ou cartão.",
      "en-US":
        "WhatsApp instance and link manager for ChatCase customers: dashboard, click analytics, leads and billing by PIX or card.",
    },
    tags: ["Next.js", "WhatsApp", "Dashboard"],
    url: "https://casezap.chatcase.com.br",
    note: { "pt-BR": "Acesso para clientes", "en-US": "Customer access only" },
  },
  {
    id: "chatcase",
    title: "ChatCase",
    kind: { "pt-BR": "Chatbots e automação", "en-US": "Chatbots and automation" },
    context: "Case",
    description: {
      "pt-BR":
        "Plataforma de chatbots e atendimento com IA na API oficial do WhatsApp, Meta Business Partner. Desenvolvi o site, os geradores de link para WhatsApp e para lotéricas, a central com 500 guias e a ligação com o CaseZap.",
      "en-US":
        "Chatbot and AI customer service platform on the official WhatsApp API, a Meta Business Partner. I built the site, the WhatsApp and lottery link generators, the hub with 500 guides and the link to CaseZap.",
    },
    tags: ["Next.js", "WhatsApp", "Chatbots", { "pt-BR": "IA", "en-US": "AI" }],
    url: "https://chatcase.com.br",
  },
  {
    id: "case-agencia",
    title: "Case Agência Digital",
    kind: "Landing page",
    context: "Case",
    description: {
      "pt-BR":
        "Site da agência: uma página com os produtos, os clientes, o mapa das lotéricas atendidas e os serviços, em Next.js pré-renderizado. Os botões de contato abrem o WhatsApp do CEO com a mensagem pronta.",
      "en-US":
        "The agency's website: one page with its products, clients, a map of the lottery retailers it serves and its services, in prerendered Next.js. The contact buttons open the CEO's WhatsApp with a ready-made message.",
    },
    tags: ["Next.js", "React", "Tailwind CSS", "SEO"],
    url: "https://caseagenciadigital.com.br",
  },
  {
    id: "loteria-amazonas",
    title: "Loteria Amazonas",
    kind: "E-commerce",
    context: { "pt-BR": "Cliente", "en-US": "Client" },
    description: {
      "pt-BR":
        "Site da lotérica Rainha do Jogo, em Goiânia desde 1989, hoje publicado na LotoHub com domínio próprio: vitrine de bolões oficiais da CAIXA com pedido pelo WhatsApp, resultados de 11 loterias e campanhas no Google Ads.",
      "en-US":
        "Website of the Rainha do Jogo lottery retailer, in Goiânia since 1989, now published on LotoHub with its own domain: a storefront of official CAIXA pools with orders on WhatsApp, results for 11 lotteries and Google Ads campaigns.",
    },
    tags: ["LotoHub", "Next.js", "WhatsApp", "Google Ads"],
    url: "https://loteriaamazonas.com.br",
  },
  {
    id: "loteria-caseshop",
    title: "Loteria CaseShop",
    kind: "E-commerce",
    context: "Case",
    description: {
      "pt-BR":
        "Loja de bolões on-line da Case, com um site por lotérica: prêmios estimados e resultados das loterias da CAIXA, cotas no carrinho e compra fechada pelo WhatsApp.",
      "en-US":
        "Case's online lottery pool store, with one site per retailer: estimated jackpots and results for the CAIXA lotteries, shares in a cart and the purchase closed on WhatsApp.",
    },
    tags: ["Next.js", "Supabase", "E-commerce"],
    url: "https://caseshop.com.br",
  },
  {
    id: "caseshop",
    title: "CaseShop",
    kind: "Landing page",
    context: "Case",
    description: {
      "pt-BR":
        "Página da CaseShop, plataforma que transforma o WhatsApp em loja: catálogo, atendimento com IA, recuperação de carrinho, campanhas e métricas.",
      "en-US":
        "Landing page for CaseShop, a platform that turns WhatsApp into a store: catalog, AI-assisted service, cart recovery, campaigns and analytics.",
    },
    tags: ["Next.js", "Chat commerce", "Landing page"],
    url: "https://caseshop.ewzxyh.com",
  },
  {
    id: "lorenzpay",
    title: "LorenzPay",
    kind: "Landing page",
    context: { "pt-BR": "Cliente", "en-US": "Client" },
    description: {
      "pt-BR":
        "Página da LorenzPay, serviço de recebimento por PIX que assume a defesa contra contestações MED 2.0. Explica o fluxo em etapas, traz perguntas frequentes e leva ao contato pelo WhatsApp.",
      "en-US":
        "Landing page for LorenzPay, a PIX collection service that takes over the defense against MED 2.0 disputes. It explains the flow step by step, answers common questions and leads to WhatsApp contact.",
    },
    tags: ["Next.js", "PIX", "Landing page"],
    url: "https://lorenzpay.ewzxyh.com",
  },
]
