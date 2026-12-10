import { capturedMedia, tx } from "./helpers"
import type { CaseStudy } from "./types"

export const chatcase: CaseStudy = {
  slug: "chatcase",
  summary: tx(
    "Site, ferramentas e central de guias da ChatCase, plataforma de chatbot e atendimento na API oficial do WhatsApp, Meta Business Partner.",
    "Website, tools and guide hub for ChatCase, a chatbot and customer-service platform on the official WhatsApp API and a Meta Business Partner.",
  ),
  seoDescription: tx(
    "Estudo de caso da ChatCase: site em Next.js com planos, 500 guias, geradores de link para WhatsApp e lotéricas e um painel interno ligado ao CaseZap.",
    "ChatCase case study: a Next.js website with plans, 500 guides, WhatsApp and lottery link generators and an internal panel connected to CaseZap.",
  ),
  role: tx("Site, ferramentas e integração na Case", "Website, tools and integration at Case"),
  client: "Case Agência Digital",
  status: tx("No ar", "Live"),
  platform: tx("Site, ferramentas web e central de guias", "Website, web tools and guide hub"),
  links: [
    { label: "chatcase.com.br", url: "https://chatcase.com.br" },
    { label: tx("Gerador de link do WhatsApp", "WhatsApp link generator (Portuguese)"), url: "https://chatcase.com.br/whatsapp-gerador-de-links" },
    { label: tx("Central de guias, com 500 textos", "Guide hub, with 500 articles (Portuguese)"), url: "https://chatcase.com.br/conteudo" },
  ],
  stack: ["Next.js", "Tailwind CSS", "Radix UI", "Supabase", "PWA", "Vercel"],
  challenge: [
    tx(
      "A ChatCase vende chatbot e atendimento na API oficial do WhatsApp para empresas de qualquer porte. O site precisava explicar um produto amplo (fluxos em blocos, oito canais na mesma caixa de entrada, IA, campanhas e integrações), mostrar os preços e levar ao teste grátis.",
      "ChatCase sells chatbots and customer service on the official WhatsApp API to businesses of any size. The website had to explain a broad product (block-based flows, eight channels in one inbox, AI, campaigns and integrations), show the prices and lead to the free trial.",
    ),
    tx(
      "Também precisava trazer visitantes pela busca, com ferramentas gratuitas e conteúdo que buscadores e assistentes de IA conseguissem ler.",
      "It also had to bring visitors in from search, with free tools and content that search engines and AI assistants can read.",
    ),
  ],
  solution: [
    tx(
      "Desenvolvi o site em Next.js. O topo da página inicial mostra o painel e o WhatsApp do cliente em dois vídeos de 14 segundos, e as seções seguintes trazem cenas de fluxos, caixa de entrada, IA e campanhas. Os quatro planos aparecem com preço mensal e anual, do Iniciante gratuito ao Enterprise de R$ 997 por mês, com 14 dias do Pro sem cartão.",
      "I built the website in Next.js. The top of the home page shows the dashboard and the customer's WhatsApp in two 14-second videos, and the sections below show scenes of flows, the inbox, AI and campaigns. The four plans are listed with monthly and yearly prices, from the free Iniciante plan to Enterprise at R$ 997 a month, with 14 days of Pro and no card.",
    ),
    tx(
      "Junto vieram dois geradores gratuitos: o de link do WhatsApp, com mensagem pronta e QR Code que conta os cliques, e o de link da lotérica no marketplace da CAIXA. Uma central com 500 guias em 12 coleções tem versão em Markdown de cada texto, e um painel interno acompanha os QR Codes e lê as instâncias e os links do CaseZap.",
      "Two free generators came with it: one for WhatsApp links, with a ready message and a QR code that counts clicks, and one for a lottery retailer's link on the CAIXA marketplace. A hub with 500 guides in 12 collections has a Markdown version of every article, and an internal panel tracks the QR codes and reads instances and links from CaseZap.",
    ),
  ],
  contributions: [
    tx("Site em Next.js, com planos e preços", "Next.js website with plans and pricing"),
    tx("Vídeos do painel e cenas do produto na página inicial", "Dashboard videos and product scenes on the home page"),
    tx("Gerador de link do WhatsApp com QR Code que conta cliques", "WhatsApp link generator with a QR code that counts clicks"),
    tx("Gerador de link da lotérica no marketplace da CAIXA", "Link generator for lottery retailers on the CAIXA marketplace"),
    tx("Central com 500 guias, em HTML e Markdown", "A hub with 500 guides, in HTML and Markdown"),
    tx("Painel interno com métricas de QR Code e dados do CaseZap", "Internal panel with QR code analytics and CaseZap data"),
  ],
  features: [
    {
      title: tx("Oito canais", "Eight channels"),
      description: tx(
        "WhatsApp, Instagram, Messenger, Telegram, Google Business Messages, Line, Viber e WeChat no mesmo painel, nos planos pagos.",
        "WhatsApp, Instagram, Messenger, Telegram, Google Business Messages, Line, Viber and WeChat in one dashboard, on the paid plans.",
      ),
    },
    {
      title: tx("Fluxos e IA", "Flows and AI"),
      description: tx(
        "Atendimento desenhado em blocos e IA que responde com a base da empresa.",
        "Customer service designed in blocks and AI that answers from the company's own knowledge base.",
      ),
    },
    {
      title: tx("API oficial do WhatsApp", "Official WhatsApp API"),
      description: tx(
        "Vários atendentes no mesmo número, sem celular nem QR code. A Meta cobra por mensagem, sem taxa extra da ChatCase.",
        "Several agents on the same number, with no phone or QR code. Meta charges per message, with no extra fee from ChatCase.",
      ),
    },
    {
      title: tx("Planos", "Plans"),
      description: tx(
        "Iniciante gratuito, Standard a R$ 279, Pro a R$ 549 e Enterprise a R$ 997 por mês, com 14 dias do Pro sem cartão.",
        "Iniciante for free, Standard at R$ 279, Pro at R$ 549 and Enterprise at R$ 997 a month, with 14 days of Pro and no card.",
      ),
    },
    {
      title: tx("Geradores de link", "Link generators"),
      description: tx(
        "Link de WhatsApp com mensagem pronta e QR Code, e link da lotérica no marketplace da CAIXA.",
        "A WhatsApp link with a ready message and a QR code, and a lottery retailer's link on the CAIXA marketplace.",
      ),
    },
    {
      title: tx("Central de guias", "Guide hub"),
      description: tx(
        "500 textos em 12 coleções, de integrações e comparações a guias para desenvolvedores.",
        "500 articles in 12 collections, from integrations and comparisons to developer guides.",
      ),
    },
  ],
  engineering: [
    {
      title: tx("Next.js no Vercel", "Next.js on Vercel"),
      description: tx(
        "Next.js com React Compiler, Tailwind CSS e componentes Radix. O site funciona como PWA, com página offline.",
        "Next.js with the React Compiler, Tailwind CSS and Radix components. The site works as a PWA, with an offline page.",
      ),
    },
    {
      title: tx("Conteúdo legível por IA", "Content AI can read"),
      description: tx(
        "Cada guia tem versão em Markdown, e o site publica llms.txt, llms-full.txt e um catálogo em /.well-known/ai-catalog.json.",
        "Every guide has a Markdown version, and the site publishes llms.txt, llms-full.txt and a catalog at /.well-known/ai-catalog.json.",
      ),
    },
    {
      title: tx("Busca de lotéricas", "Lottery retailer search"),
      description: tx(
        "A busca roda no Supabase, em uma função com índices de trigramas, limitada a 30 consultas por minuto por IP.",
        "Search runs on Supabase, in a function backed by trigram indexes, limited to 30 queries per minute per IP.",
      ),
    },
    {
      title: tx("Vídeos que respeitam o visitante", "Videos that respect the visitor"),
      description: tx(
        "Os dois vídeos do topo só tocam sem economia de dados e sem redução de movimento ativadas. Fora disso fica a imagem parada.",
        "The two videos at the top only play when data saver and reduced motion are off. Otherwise the still image stays.",
      ),
    },
    {
      title: tx("CaseZap no painel interno", "CaseZap in the internal panel"),
      description: tx(
        "O painel lê instâncias, links e totais do CaseZap por uma API interna com chave.",
        "The panel reads instances, links and totals from CaseZap through a keyed internal API.",
      ),
    },
  ],
  highlights: [
    { value: tx("14 dias", "14 days"), label: tx("de teste do Pro, sem cartão", "of Pro trial, no card") },
    { value: "500", label: tx("guias em 12 coleções", "guides in 12 collections") },
    { value: "8", label: tx("canais no mesmo painel", "channels in one dashboard") },
    { value: "R$ 279", label: tx("por mês no Standard; o Iniciante é gratuito", "a month on Standard; the Iniciante plan is free") },
  ],
  media: capturedMedia("chatcase", "ChatCase", 8225),
}
