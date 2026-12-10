import { capturedMedia, tx } from "./helpers"
import type { CaseStudy } from "./types"

export const loteriaCaseshop: CaseStudy = {
  slug: "loteria-caseshop",
  summary: tx(
    "Loja de bolões on-line da Case, com um site por lotérica: prêmios e resultados das loterias da CAIXA, cotas no carrinho e compra fechada pelo WhatsApp.",
    "Case's online lottery pool store, with one site per retailer: jackpots and results for the CAIXA lotteries, shares in a cart and the purchase closed on WhatsApp.",
  ),
  seoDescription: tx(
    "Estudo de caso da Loteria CaseShop: loja de bolões em Next.js e Supabase, um site por lotérica, compra pelo WhatsApp, painel e analytics próprio.",
    "Loteria CaseShop case study: a pool store on Next.js and Supabase, one site per retailer, WhatsApp checkout, an admin panel and self-hosted analytics.",
  ),
  role: tx("Desenvolvimento na Case", "Development at Case"),
  client: "Case",
  status: tx("No ar", "Live"),
  platform: tx("Loja de bolões, um site por lotérica", "Pool store, one site per retailer"),
  links: [{ label: "caseshop.com.br", url: "https://caseshop.com.br" }],
  stack: ["Next.js", "Supabase", "Tailwind CSS", "Radix UI", "Umami", "MCP", "Vercel"],
  challenge: [
    tx(
      "Vender bolões on-line exige deixar claro o que está à venda hoje, quanto cada loteria paga e quais foram os últimos resultados, e só para maiores de 18 anos. E cada lotérica precisa do seu site, com a sua marca, o seu WhatsApp e os seus bolões.",
      "Selling pools online means making clear what is on sale today, how much each lottery pays and what the latest results were, and only to adults. And each retailer needs its own site, with its brand, its WhatsApp number and its pools.",
    ),
  ],
  solution: [
    tx(
      "A loja abre com uma faixa de prêmios das loterias, um carrossel dos concursos em destaque e o catálogo de bolões. As cotas vão para o carrinho e a compra fecha pelo WhatsApp, onde a lotérica envia a foto do recibo oficial. Nenhum pagamento é feito no site. Resultados de cada modalidade, páginas institucionais e a verificação de idade completam o fluxo.",
      "The store opens with a jackpot ticker for the lotteries, a carousel of featured draws and the pool catalog. Shares go into a cart and the purchase closes on WhatsApp, where the retailer sends a photo of the official receipt. No payment is made on the site. Results for each game, institutional pages and an age gate complete the flow.",
    ),
    tx(
      "O mesmo código serve um site por lotérica: o domínio define a marca, os banners, o WhatsApp e a origem dos bolões. Cada lotérica edita o seu site e vê as métricas em um painel, e um painel master cria sites e domínios. As métricas ficam em uma instância própria do Umami.",
      "The same code serves one site per retailer: the domain sets the brand, the banners, the WhatsApp number and the pool source. Each retailer edits its site and reads its metrics in a panel, and a master panel creates sites and domains. Metrics run on a self-hosted Umami instance.",
    ),
  ],
  contributions: [
    tx("Um site por lotérica, resolvido pelo domínio, e painel master", "One site per retailer, resolved by domain, and the master panel"),
    tx("Marca, banners e conteúdo editáveis no painel da lotérica", "Brand, banners and content editable in the retailer panel"),
    tx("Métricas por lotérica com Umami, com resumo no painel", "Per-retailer metrics with Umami, with a summary in the panel"),
    tx("Eventos do Meta Pixel e da API de Conversões", "Meta Pixel and Conversions API events"),
    tx("Catálogo de bolões por lotérica para a ChatCase", "Per-retailer pool catalog for ChatCase"),
    tx("Servidor MCP administrativo com OAuth e tokens", "Admin MCP server with OAuth and tokens"),
  ],
  features: [
    {
      title: tx("Prêmios do dia", "Today's jackpots"),
      description: tx("As estimativas das loterias da CAIXA em uma faixa no topo.", "The CAIXA lottery estimates in a ticker at the top."),
    },
    {
      title: tx("Concursos em destaque", "Featured draws"),
      description: tx("Carrossel com o prêmio, o horário do sorteio e o botão de apostar.", "A carousel with the prize, the draw time and the bet button."),
    },
    {
      title: tx("Carrinho e WhatsApp", "Cart and WhatsApp"),
      description: tx(
        "As cotas vão para o carrinho e o pedido segue pronto para o WhatsApp da lotérica.",
        "Shares go into the cart and the order goes ready to the retailer's WhatsApp.",
      ),
    },
    {
      title: tx("Resultados", "Results"),
      description: tx(
        "Números sorteados e próximo prêmio de cada modalidade, com conferidor e simulador de chances.",
        "Drawn numbers and the next prize for each game, with a result checker and an odds simulator.",
      ),
    },
    {
      title: tx("Maiores de 18", "Adults only"),
      description: tx("Verificação de idade antes de mostrar a loja.", "Age verification before the store is shown."),
    },
    {
      title: tx("Vitrine em outros sites", "Storefront on other sites"),
      description: tx(
        "Faixa de prêmios e catálogo de bolões por iframe, com a altura ajustada sozinha.",
        "The jackpot ticker and the pool catalog as iframes that set their own height.",
      ),
    },
  ],
  engineering: [
    {
      title: tx("Um site por domínio", "One site per domain"),
      description: tx(
        "O domínio do pedido decide a lotérica: marca, banners, WhatsApp e integrações.",
        "The request's domain picks the retailer: brand, banners, WhatsApp number and integrations.",
      ),
    },
    {
      title: tx("Três origens de bolões", "Three pool sources"),
      description: tx(
        "API do LotoHub, ConectaLot ou Marketplace da CAIXA. A chamada ao LotoHub tem novas tentativas e disjuntor.",
        "The LotoHub API, ConectaLot or the CAIXA Marketplace. Calls to LotoHub have retries and a circuit breaker.",
      ),
    },
    {
      title: tx("MCP administrativo", "Admin MCP"),
      description: tx(
        "Assistentes de IA operam o painel em /api/mcp, com OAuth ou token, por site e em três níveis: consultar, editar e excluir.",
        "AI assistants run the panel at /api/mcp, with OAuth or a token, per site and at three levels: read, write and delete.",
      ),
    },
    {
      title: tx("Medição", "Measurement"),
      description: tx(
        "Umami próprio em subdomínio da loja e eventos do Meta Pixel repetidos pela API de Conversões.",
        "Self-hosted Umami on a subdomain of the store and Meta Pixel events repeated through the Conversions API.",
      ),
    },
    {
      title: tx("Testes e rotinas", "Tests and jobs"),
      description: tx(
        "82 arquivos de teste, 29 migrações de banco e 4 tarefas agendadas no Vercel.",
        "82 test files, 29 database migrations and 4 scheduled jobs on Vercel.",
      ),
    },
  ],
  highlights: [
    { value: "3", label: tx("origens de bolões", "pool sources") },
    { value: "18+", label: tx("verificação de idade", "age verification") },
    { value: "WhatsApp", label: tx("onde a compra fecha", "where the purchase closes") },
  ],
  media: capturedMedia("loteria-caseshop", "Loteria CaseShop", 6865),
}
