import { capturedMedia, tx } from "./helpers"
import type { CaseStudy } from "./types"

// Grapnel, at grapnel.com.br. Everything below is printed on the site, on its product pages (the rodizio, qrcode,
// analytics, pixel, bio and site subdomains, and /whitelabel) or read in the product's source (checked on 2026-12-10).
export const grapnel: CaseStudy = {
  slug: "grapnel",
  summary: tx(
    "SaaS que distribui os contatos das campanhas entre os vendedores no WhatsApp e mostra quais cliques viraram conversa.",
    "A SaaS that spreads campaign contacts across a sales team on WhatsApp and shows which clicks turned into conversations.",
  ),
  seoDescription: tx(
    "Estudo de caso da Grapnel: SaaS de distribuição de contatos e gestão de números de WhatsApp, em Next.js e Supabase, com Stripe, API e 31 idiomas.",
    "Grapnel case study: a SaaS that distributes contacts and manages WhatsApp numbers, built with Next.js and Supabase, with Stripe, an API and 31 languages.",
  ),
  role: tx("Fundador · produto e engenharia", "Founder · product and engineering"),
  client: tx("Produto próprio", "Own product"),
  status: tx("No ar, com cadastro aberto", "Live, open sign-up"),
  platform: tx("SaaS web + API", "Web SaaS + API"),
  links: [
    { label: "grapnel.com.br", url: "https://grapnel.com.br" },
    { label: tx("Revenda com a sua marca", "White-label resale"), url: "https://grapnel.com.br/whitelabel" },
  ],
  stack: ["Next.js", "Tailwind CSS", "Radix UI", "Supabase", "Stripe", "next-intl", "WhatsApp", "Webhooks", "Meta Conversions API", "Coolify"],
  challenge: [
    tx(
      "Quem anuncia para vender pelo WhatsApp costuma concentrar todos os contatos em um único número. A equipe se atropela, o cliente espera e ninguém sabe dizer de qual campanha veio cada conversa.",
      "Businesses that sell through WhatsApp ads usually funnel every contact into a single number. The team trips over itself, customers wait, and nobody can tell which campaign each conversation came from.",
    ),
    tx(
      "Os painéis de anúncio mostram cliques, não conversas. E quando um número desconecta do WhatsApp, os contatos param de chegar sem que ninguém perceba.",
      "Ad dashboards show clicks, not conversations. And when a number disconnects from WhatsApp, contacts stop arriving without anyone noticing.",
    ),
  ],
  solution: [
    tx(
      "A Grapnel junta os números da equipe em um único link. Cada clique cai no WhatsApp do próximo vendedor, segundo o rodízio e os pesos configurados, e quem volta é atendido pela mesma pessoa sempre que possível. Cada vendedor continua atendendo no próprio WhatsApp.",
      "Grapnel puts the team's numbers behind a single link. Each click lands on the next salesperson's WhatsApp according to the rotation and weights you set, and returning visitors stay with the same person whenever possible. Each salesperson keeps answering in their own WhatsApp.",
    ),
    tx(
      "O painel liga campanha, clique e conversa, mostra as vendas quando a loja WooCommerce está integrada e avisa por e-mail quando um número cai, já com o link para reconectar. A mesma conta traz QR Codes, uma página de bio grátis e até 3 sites grátis, com a interface em 31 idiomas.",
      "The dashboard connects campaign, click and conversation, shows sales when a WooCommerce store is integrated, and sends an email when a number drops, with the link to reconnect it. The same account includes QR codes, a free bio page and up to 3 free sites, with the interface in 31 languages.",
    ),
  ],
  contributions: [
    tx("Ideia, posicionamento e preço do produto", "Product idea, positioning and pricing"),
    tx("Interface do painel e das páginas de cada produto", "Dashboard interface and a landing page for each product"),
    tx("Distribuição de contatos com rodízio, pesos e número alternativo", "Contact distribution with rotation, weights and a fallback number"),
    tx("Conexão de números por QR Code e alertas de desconexão", "Number connection by QR code and disconnection alerts"),
    tx("Cobrança recorrente por número com Stripe e revenda com Stripe Connect", "Recurring per-number billing with Stripe and resale through Stripe Connect"),
    tx("API, webhooks e integrações de campanha", "API, webhooks and campaign integrations"),
  ],
  features: [
    {
      title: tx("Link da equipe", "Team link"),
      description: tx(
        "Um endereço para anúncios, bio e site. Cada contato vai para o vendedor da vez, com pesos por vendedor, vínculo com quem já atendeu e número alternativo quando ninguém está conectado.",
        "One address for ads, bios and websites. Each contact goes to whoever is next, with a weight per salesperson, returning visitors kept with the same person and a fallback number when nobody is connected.",
      ),
    },
    {
      title: tx("Campanhas, conversas e vendas", "Campaigns, conversations and sales"),
      description: tx(
        "Cliques, contatos e conversas por campanha, com UTMs. As vendas do WooCommerce chegam à campanha pelo cupom do link ou pelo telefone do pedido, e os resultados podem ser compartilhados por link e PIN, só para leitura.",
        "Clicks, contacts and conversations per campaign, with UTMs. WooCommerce sales reach the campaign through the link's coupon or the order's phone number, and results can be shared through a read-only link and PIN.",
      ),
    },
    {
      title: tx("Pixel e API de Conversões", "Pixel and Conversions API"),
      description: tx(
        "O link dispara o Meta Pixel e a tag do Google Ads antes de abrir a conversa e repete o evento pelo servidor, com o mesmo ID, para a Meta descartar a cópia.",
        "The link fires the Meta Pixel and the Google Ads tag before opening the chat and repeats the event from the server with the same ID, so Meta discards the copy.",
      ),
    },
    {
      title: tx("QR Code, bio e site", "QR code, bio and site"),
      description: tx(
        "QR Code grátis para o WhatsApp e QR dinâmico, que muda de destino sem reimprimir. Toda conta tem uma página de bio grátis com até 12 botões e até 3 sites grátis, montados a partir de modelos.",
        "A free WhatsApp QR code and a dynamic QR that changes destination without reprinting. Every account gets a free bio page with up to 12 buttons and up to 3 free sites built from templates.",
      ),
    },
    {
      title: tx("Alerta de desconexão", "Disconnection alert"),
      description: tx(
        "E-mail para o dono da conta quando um número cai, com o link para reconectar.",
        "An email to the account owner when a number drops, with the link to reconnect it.",
      ),
    },
    {
      title: tx("Revenda com a sua marca", "White-label resale"),
      description: tx(
        "Parceiros revendem a plataforma com domínio, logo e Stripe próprios e definem o preço. São três planos: Starter sem mensalidade, com 20% de cada venda para a plataforma, Pro a R$ 297,00 e Scale a R$ 597,00 por mês.",
        "Partners resell the platform under their own domain, logo and Stripe account and set the price. Three plans: Starter with no monthly fee and 20% of each sale to the platform, Pro at R$ 297.00 and Scale at R$ 597.00 a month.",
      ),
    },
  ],
  engineering: [
    {
      title: tx("Uma base em Next.js", "One Next.js codebase"),
      description: tx(
        "Páginas públicas, guias, documentação e painel no mesmo projeto Next.js (App Router), com Tailwind CSS, componentes Radix e Postgres no Supabase. A página de cada produto fica em um subdomínio servido pela mesma aplicação.",
        "Public pages, guides, docs and dashboard in the same Next.js (App Router) project, with Tailwind CSS, Radix components and Postgres on Supabase. Each product's page lives on a subdomain served by the same app.",
      ),
    },
    {
      title: tx("31 idiomas", "31 languages"),
      description: tx(
        "Interface e páginas públicas em 31 idiomas com next-intl: os 30 mais falados, com o português nas grafias do Brasil e de Portugal. Árabe, urdu e persa aparecem da direita para a esquerda.",
        "Interface and public pages in 31 languages with next-intl: the 30 most spoken, with Portuguese in its Brazilian and European spellings. Arabic, Urdu and Persian render right to left.",
      ),
    },
    {
      title: tx("Cobrança por número", "Per-number billing"),
      description: tx(
        "Cobrança recorrente no cartão pelo Stripe, por número conectado: mensal, com desconto a partir de dois números, ou anual. O cliente cancela a renovação pelo painel. Na revenda, o Stripe Connect cobra direto na conta do parceiro.",
        "Recurring card billing through Stripe, per connected number: monthly, discounted from two numbers, or yearly. Customers cancel the renewal from the dashboard. For resale, Stripe Connect charges directly on the partner's account.",
      ),
    },
    {
      title: tx("WhatsApp e integrações", "WhatsApp and integrations"),
      description: tx(
        "Os números entram pelo QR Code de \"Aparelhos conectados\", então a equipe não troca de aplicativo. API e webhooks deixam bots e sistemas externos usarem os mesmos números.",
        "Numbers join through WhatsApp's linked-devices QR code, so the team does not switch apps. An API and webhooks let bots and external systems use the same numbers.",
      ),
    },
    {
      title: tx("O build barra o deploy", "The build gates the deploy"),
      description: tx(
        "O Coolify publica cada push na branch principal. O build roda lint, TypeScript e os testes unitários antes, e uma falha barra o deploy. Os testes com Postgres e de ponta a ponta rodam agendados no servidor.",
        "Coolify deploys each push to the main branch. The build runs lint, TypeScript and the unit tests first, and a failure blocks the deploy. The Postgres and end-to-end tests run on a schedule on the server.",
      ),
    },
  ],
  highlights: [
    { value: tx("1 link", "1 link"), label: tx("para a equipe inteira", "for the whole team") },
    { value: "R$ 4,08", label: tx("por número/mês no plano anual", "per number per month, yearly plan") },
    { value: "31", label: tx("idiomas na interface", "interface languages") },
    { value: "3", label: tx("integrações de campanha: Meta Pixel, API de Conversões e Google Ads", "campaign integrations: Meta Pixel, Conversions API and Google Ads") },
  ],
  media: capturedMedia("grapnel", "Grapnel", 8071),
}
