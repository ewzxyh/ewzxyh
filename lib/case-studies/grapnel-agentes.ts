import { capturedMedia, tx } from "./helpers"
import type { CaseStudy } from "./types"

// Grapnel for AI agents, at bot.grapnel.com.br. Everything below is printed on that page, its FAQ or Grapnel's
// llms.txt and API docs, or counted in the product's source (checked on 2026-12-10).
export const grapnelAgentes: CaseStudy = {
  slug: "grapnel-agentes",
  summary: tx(
    "Produto que conecta um número de WhatsApp a um agente de IA por QR Code: o agente lê conversas e grupos e responde por MCP ou API, com chaves de permissões limitadas e cobrança por número.",
    "A product that connects a WhatsApp number to an AI agent by QR code: the agent reads chats and groups and replies over MCP or an API, with scoped keys and billing per number.",
  ),
  seoDescription: tx(
    "Estudo de caso da Grapnel para agentes: WhatsApp para agentes de IA por MCP (19 ferramentas) e API, com webhooks assinados, idempotência e chaves com permissões.",
    "Grapnel for agents case study: WhatsApp for AI agents over MCP (19 tools) and an API, with signed webhooks, idempotency and scoped keys.",
  ),
  role: tx("Fundador · produto e engenharia", "Founder · product and engineering"),
  client: tx("Produto próprio", "Own product"),
  status: tx("No ar, com cadastro aberto", "Live, open sign-up"),
  platform: tx("API, servidor MCP e webhooks", "API, MCP server and webhooks"),
  links: [
    { label: "bot.grapnel.com.br", url: "https://bot.grapnel.com.br" },
    { label: tx("Documentação da API", "API docs"), url: "https://grapnel.com.br/docs" },
  ],
  stack: ["Next.js", "MCP", "API REST", "OpenAPI", "Webhooks", "Supabase", "Stripe", "WhatsApp"],
  challenge: [
    tx(
      "Agentes de IA já escrevem, resumem e decidem, mas ficam de fora do WhatsApp, onde estão os clientes e os grupos de trabalho. Ligar um agente ao número que a empresa já usa costuma exigir infraestrutura própria e cuidado com o que ele pode fazer.",
      "AI agents can already write, summarize and decide, but they are left out of WhatsApp, where customers and work groups are. Connecting an agent to the number a business already uses usually means running your own infrastructure and worrying about what the agent is allowed to do.",
    ),
    tx(
      "E o agente precisa saber quando chega mensagem nova sem perder eventos quando o servidor dele cai, e sem mandar a mesma mensagem duas vezes quando repete uma chamada.",
      "And the agent needs to hear about new messages without losing events when its server is down, and without sending the same message twice when it retries a call.",
    ),
  ],
  solution: [
    tx(
      "A Grapnel para agentes conecta o número pelo QR Code de Aparelhos conectados e entrega ao agente uma chave de API com permissões e validade de 1 a 365 dias, revogável a qualquer momento. Com ela, o agente usa o servidor MCP, com 19 ferramentas, ou a API HTTP para ler conversas e grupos, responder e enviar PDF, áudio e localização.",
      "Grapnel for agents connects the number through WhatsApp's linked-devices QR code and gives the agent an API key with permissions and a validity of 1 to 365 days, revocable at any time. With it, the agent uses the MCP server, with 19 tools, or the HTTP API to read chats and groups, reply and send PDFs, audio and locations.",
    ),
    tx(
      "Cada mensagem nova vira um evento assinado com HMAC SHA-256 no servidor do agente; se ele cair, a Grapnel faz até 8 tentativas em 24 horas, e o histórico fica na API por até 7 dias. O preço é por número conectado, não por mensagem: R$ 9,90 por mês, R$ 7,00 cada a partir de dois números, ou R$ 49,00 por ano.",
      "Every new message becomes an event signed with HMAC SHA-256 on the agent's server; if it is down, Grapnel makes up to 8 attempts in 24 hours, and the history stays in the API for up to 7 days. Pricing is per connected number, not per message: R$ 9.90 a month, R$ 7.00 each from two numbers, or R$ 49.00 a year.",
    ),
  ],
  contributions: [
    tx("Produto, posicionamento e preço para agentes de IA", "Product, positioning and pricing for AI agents"),
    tx("Servidor MCP e API HTTP sobre a mesma API da Grapnel", "MCP server and HTTP API on the same Grapnel API"),
    tx("Chaves com permissões, validade e revogação", "Keys with permissions, expiry and revocation"),
    tx("Webhooks assinados, com reenvio e histórico para recuperar eventos", "Signed webhooks, with retries and history to recover events"),
    tx("Landing page com o fluxo do WhatsApp ao agente demonstrado", "Landing page demonstrating the flow from WhatsApp to the agent"),
    tx("Guias de conexão para 12 agentes e ferramentas", "Connection guides for 12 agents and tools"),
  ],
  features: [
    {
      title: tx("Lê e responde", "Reads and replies"),
      description: tx(
        "O agente lê conversas individuais e grupos, resume o dia e responde com texto, PDF, imagem, áudio ou localização pelo número que a empresa já usa. Ler conversas individuais pede a permissão chats:read.",
        "The agent reads one-to-one chats and groups, sums up the day and replies with text, PDFs, images, audio or locations from the number the business already uses. Reading one-to-one chats needs the chats:read permission.",
      ),
    },
    {
      title: tx("Chaves com permissões", "Scoped keys"),
      description: tx(
        "Cada chave só faz o que as permissões deixam, vale de 1 a 365 dias, pode ser limitada a alguns números e para de funcionar ao ser revogada.",
        "Each key only does what its permissions allow, lasts 1 to 365 days, can be limited to some numbers and stops working once revoked.",
      ),
    },
    {
      title: tx("Webhooks assinados", "Signed webhooks"),
      description: tx(
        "Mensagem nova vira evento no servidor do agente, assinado com HMAC SHA-256 e reenviado se ele cair.",
        "A new message becomes an event on the agent's server, signed with HMAC SHA-256 and retried if it is down.",
      ),
    },
    {
      title: tx("Sem mensagem duplicada", "No duplicate messages"),
      description: tx(
        "Com a mesma Idempotency-Key, uma chamada repetida não envia a mensagem de novo.",
        "With the same Idempotency-Key, a retried call does not send the message again.",
      ),
    },
    {
      title: tx("Aviso de desconexão", "Disconnection alert"),
      description: tx(
        "Se o número cair, o dono da conta recebe um e-mail com o caminho para reconectar.",
        "If the number drops, the account owner gets an email with the way to reconnect it.",
      ),
    },
    {
      title: tx("Guias por agente", "A guide per agent"),
      description: tx(
        "Passo a passo para agentes.chat, OpenBot, Grokbot, GPT Dot, Claude Duo, Hermes, n8n, Meta Muse, DougBot, OpenClaw, Claude Code e Cursor. Outros clientes MCP, como Codex e Cline, usam a mesma URL.",
        "Step-by-step guides for agentes.chat, OpenBot, Grokbot, GPT Dot, Claude Duo, Hermes, n8n, Meta Muse, DougBot, OpenClaw, Claude Code and Cursor. Other MCP clients, such as Codex and Cline, use the same URL.",
      ),
    },
  ],
  engineering: [
    {
      title: tx("MCP e API com a mesma chave", "MCP and API with one key"),
      description: tx(
        "O servidor MCP (Streamable HTTP, sem estado) e a API REST aceitam a mesma chave Bearer: qualquer cliente MCP, ou qualquer agente que chame HTTP, fala pelo mesmo número. O servidor aceita as versões do protocolo de 2024-11-05 a 2026-07-28.",
        "The MCP server (Streamable HTTP, stateless) and the REST API take the same Bearer key: any MCP client, or any agent that calls HTTP, talks through the same number. The server accepts protocol versions 2024-11-05 through 2026-07-28.",
      ),
    },
    {
      title: tx("19 ferramentas, 120 operações", "19 tools, 120 operations"),
      description: tx(
        "Doze ferramentas cobrem o dia a dia do agente (listar números, ler, responder, reagir, marcar como lida), quatro configuram os webhooks e três listam, descrevem e chamam as 120 operações de WhatsApp espelhadas na API. O agente só vê as ferramentas que as permissões da chave liberam.",
        "Twelve tools cover the agent's routine (list numbers, read, reply, react, mark as read), four set up webhooks and three list, describe and call the 120 WhatsApp operations mirrored in the API. The agent only sees the tools its key's permissions allow.",
      ),
    },
    {
      title: tx("Eventos que não se perdem", "Events that are not lost"),
      description: tx(
        "Webhooks assinados com o segredo do cliente e reenviados com espera crescente em erros 5xx, 408 e 429: até 8 tentativas em 24 horas, com 7 dias de histórico na API.",
        "Webhooks signed with the customer's secret and retried with growing backoff on 5xx, 408 and 429 errors: up to 8 attempts in 24 hours, with 7 days of history in the API.",
      ),
    },
    {
      title: tx("Idempotência nos envios", "Idempotent sends"),
      description: tx(
        "Envios aceitam Idempotency-Key e a resposta fica guardada por 24 horas, então um agente que repete a chamada depois de uma falha não duplica a mensagem. Os erros seguem a RFC 9457 (application/problem+json).",
        "Sends accept an Idempotency-Key and the response is kept for 24 hours, so an agent that retries after a failure does not duplicate the message. Errors follow RFC 9457 (application/problem+json).",
      ),
    },
    {
      title: tx("Limites claros", "Clear limits"),
      description: tx(
        "60 requisições por minuto por conta e chaves com permissões mínimas, para o agente falar só com quem espera a mensagem.",
        "60 requests per minute per account and least-privilege keys, so the agent only talks to people who expect it.",
      ),
    },
  ],
  highlights: [
    { value: "19", label: tx("ferramentas no servidor MCP", "tools on the MCP server") },
    { value: "120", label: tx("operações de WhatsApp pela API e pelo MCP", "WhatsApp operations through the API and MCP") },
    { value: "R$ 9,90", label: tx("por número/mês, sem cobrança por mensagem", "per number per month, no per-message fees") },
    { value: tx("8 tentativas", "8 attempts"), label: tx("de entrega de cada evento em 24 horas se o servidor do agente cair", "to deliver each event within 24 hours if the agent's server is down") },
  ],
  media: capturedMedia("grapnel-agentes", tx("Grapnel para agentes", "Grapnel for agents"), 7657),
}
