import { tx } from "./helpers"
import type { CaseStudy } from "./types"

export const casezap: CaseStudy = {
  slug: "casezap",
  summary: tx(
    "Gerenciador de instâncias e links de WhatsApp para os clientes da ChatCase, com análises de cliques, leads, cobrança por PIX ou cartão e painel administrativo.",
    "A WhatsApp instance and link manager for ChatCase customers, with click analytics, leads, PIX or card billing and an admin panel.",
  ),
  seoDescription: tx(
    "Estudo de caso do CaseZap: SaaS em Next.js e Supabase para instâncias e links de WhatsApp, com acesso por código ou PIN, PIX, Stripe e servidor MCP.",
    "CaseZap case study: a Next.js and Supabase SaaS for WhatsApp instances and links, with code or PIN sign-in, PIX, Stripe and an MCP server.",
  ),
  role: tx("Criação e desenvolvimento na Case", "Created and built at Case"),
  client: "Case Agência Digital",
  status: tx("Em produção · acesso para clientes", "In production · customer access only"),
  platform: tx("SaaS web instalável (PWA)", "Installable web SaaS (PWA)"),
  links: [{ label: tx("casezap.chatcase.com.br (acesso para clientes)", "casezap.chatcase.com.br (customer sign-in)"), url: "https://casezap.chatcase.com.br" }],
  stack: ["Next.js", "Supabase", "WhatsApp", "Stripe", "MCP", "PWA", "Vercel"],
  challenge: [
    tx(
      "Os clientes da ChatCase usam vários números de WhatsApp, cada um em uma instância. Faltava um lugar para criar e conectar essas instâncias, ver quais caíram e pagar pelas adicionais sem depender do suporte.",
      "ChatCase customers use several WhatsApp numbers, each on its own instance. They needed one place to create and connect those instances, see which ones dropped and pay for extra ones without going through support.",
    ),
    tx(
      "Quem divulga um número em anúncios também quer repartir os contatos entre os atendentes e saber quais links trazem conversas.",
      "Anyone who advertises a number also wants to split contacts among agents and know which links bring conversations.",
    ),
  ],
  solution: [
    tx(
      "O CaseZap reúne as instâncias de cada workspace em um painel: criar, conectar por QR Code, etiquetar, bloquear e acompanhar o status. Cada workspace pago da ChatCase tem uma instância gratuita. As demais são compradas por PIX ou cartão, no plano mensal ou anual, com cupons.",
      "CaseZap gathers each workspace's instances in one dashboard: create, connect by QR code, tag, lock and follow the status. Every paid ChatCase workspace gets one free instance. Extra ones are bought by PIX or card, on a monthly or yearly plan, with coupons.",
    ),
    tx(
      "Os links de WhatsApp repartem os cliques entre vários números e mantêm o mesmo visitante com o mesmo atendente. As análises mostram cliques, conversões, aparelhos, países, origens e UTMs, e a tela de leads lista quem clicou e mandou mensagem. O acesso é por código enviado por e-mail ou por PIN de 6 dígitos, e o painel instala como aplicativo.",
      "WhatsApp links split clicks among several numbers and keep the same visitor with the same agent. Analytics show clicks, conversions, devices, countries, referrers and UTMs, and the leads screen lists who clicked and sent a message. Sign-in uses an emailed code or a 6-digit PIN, and the dashboard installs as an app.",
    ),
  ],
  contributions: [
    tx("Produto e interface do painel do cliente e do admin", "Product and interface of the customer dashboard and the admin"),
    tx("Instâncias: criação, conexão por QR Code, etiquetas e aviso de desconexão", "Instances: creation, QR code connection, tags and disconnection notices"),
    tx("Links com rodízio de números, QR Code e análises de cliques", "Links with number rotation, QR codes and click analytics"),
    tx("Cobrança por PIX (CasePay) e cartão (Stripe), com cupons", "Billing by PIX (CasePay) and card (Stripe), with coupons"),
    tx("Acesso por código no e-mail ou PIN, conferido no workspace da ChatCase", "Sign-in by emailed code or PIN, checked against the ChatCase workspace"),
    tx("Servidor MCP do admin, com OAuth", "Admin MCP server, with OAuth"),
  ],
  features: [
    {
      title: tx("Instâncias", "Instances"),
      description: tx(
        "Criar, conectar por QR Code e ver o status de cada número, em cartões ou lista, com etiquetas.",
        "Create, connect by QR code and see the status of every number, as cards or a list, with tags.",
      ),
    },
    {
      title: tx("Links de WhatsApp", "WhatsApp links"),
      description: tx(
        "Um link reparte os cliques entre vários números e mensagens, com pastas, lixeira e QR Code.",
        "One link splits clicks among several numbers and messages, with folders, a trash and a QR code.",
      ),
    },
    {
      title: tx("Análises", "Analytics"),
      description: tx(
        "Cliques, conversões, aparelhos, navegadores, países, origens, horários e UTMs, por link ou no total.",
        "Clicks, conversions, devices, browsers, countries, referrers, hours and UTMs, per link or overall.",
      ),
    },
    {
      title: "Leads",
      description: tx(
        "Quem clicou e mandou mensagem, por atendente, com exportação em CSV.",
        "Who clicked and sent a message, per agent, with CSV export.",
      ),
    },
    {
      title: tx("Pagamentos", "Payments"),
      description: tx(
        "Instâncias extras por PIX Copia e Cola ou cartão, plano mensal ou anual, com cupom e renovação.",
        "Extra instances by PIX or card, on a monthly or yearly plan, with coupons and renewal.",
      ),
    },
    {
      title: tx("Chamados e logs", "Tickets and logs"),
      description: tx(
        "Suporte por chamados dentro do painel e registro de atividade do workspace para o proprietário.",
        "Support tickets inside the dashboard and a workspace activity log for the owner.",
      ),
    },
  ],
  engineering: [
    {
      title: tx("Next.js e Supabase no Vercel", "Next.js and Supabase on Vercel"),
      description: tx(
        "203 rotas de API, 64 migrations e 11 tarefas agendadas, que sincronizam o status das instâncias, renovam cobranças e avisam desconexões.",
        "203 API routes, 64 migrations and 11 scheduled jobs that sync instance status, renew charges and send disconnection notices.",
      ),
    },
    {
      title: tx("Acesso sem senha", "Passwordless sign-in"),
      description: tx(
        "Código de 6 dígitos por e-mail, válido por 10 minutos e conferido no workspace da ChatCase, ou PIN de 6 dígitos definido pelo proprietário. Três PINs errados bloqueiam o acesso por uma hora.",
        "A 6-digit emailed code, valid for 10 minutes and checked against the ChatCase workspace, or a 6-digit PIN set by the owner. Three wrong PINs block sign-in for an hour.",
      ),
    },
    {
      title: tx("Mesmo visitante, mesmo atendente", "Same visitor, same agent"),
      description: tx(
        "O redirecionamento guarda um identificador em cookie por 400 dias e devolve o visitante ao número que o atendeu. Se essa instância desconectar, ele recebe outro número.",
        "The redirect keeps an identifier in a cookie for 400 days and sends the visitor back to the number that served them. If that instance disconnects, they get another number.",
      ),
    },
    {
      title: tx("Meta Pixel e API de Conversões", "Meta Pixel and Conversions API"),
      description: tx(
        "Os links disparam o Pixel, e o evento de lead vai pelo servidor quando a mensagem com o código de conversão chega.",
        "Links fire the Pixel, and the lead event is sent server-side when the message carrying the conversion code arrives.",
      ),
    },
    {
      title: tx("Admin com MCP", "Admin with MCP"),
      description: tx(
        "O admin expõe um servidor MCP em /api/mcp, com OAuth e três níveis de permissão, para consultar e operar o painel por assistentes de IA.",
        "The admin exposes an MCP server at /api/mcp, with OAuth and three permission levels, to query and operate the panel from AI assistants.",
      ),
    },
  ],
  highlights: [
    { value: "1", label: tx("instância gratuita por workspace pago da ChatCase", "free instance per paid ChatCase workspace") },
    { value: tx("400 dias", "400 days"), label: tx("com o mesmo visitante no mesmo atendente", "keeping the same visitor with the same agent") },
    { value: tx("PIX ou cartão", "PIX or card"), label: tx("para comprar instâncias extras", "to buy extra instances") },
  ],
  media: {
    desktop: {
      src: "/projects/casezap/desktop.webp",
      width: 2880,
      height: 1800,
      alt: tx(
        "Painel do CaseZap no tema claro: links de redirecionamento, instâncias de WhatsApp e status da assinatura",
        "CaseZap dashboard in the light theme: redirect links, WhatsApp instances and subscription status",
      ),
    },
    mobile: {
      src: "/projects/casezap/mobile.webp",
      width: 780,
      height: 1688,
      alt: tx("Painel do CaseZap no celular", "CaseZap dashboard on a phone"),
    },
    og: "/projects/casezap/og.jpg",
  },
}
