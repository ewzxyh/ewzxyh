import { capturedMedia, tx } from "./helpers"
import type { CaseStudy } from "./types"

// LotoHub Marketplace (Loteria Marketplace until November 2026), at loteriamarketplace.com.br. Everything below is printed
// on the site or read in its source (checked on 2026-12-10).
export const lotohubMarketplace: CaseStudy = {
  slug: "lotohub-marketplace",
  summary: tx(
    "Vitrine pública de bolões de lotéricas: o apostador compara prêmio, chances e preço da cota, e paga no Loterias Online, o site oficial da CAIXA, ou direto com a lotérica.",
    "A public storefront for lottery retailers' pools: buyers compare prize, odds and share price, then pay on Loterias Online, CAIXA's official site, or directly with the retailer.",
  ),
  seoDescription: tx(
    "Estudo de caso do LotoHub Marketplace: vitrine em Next.js que reúne bolões de lotéricas, mostra chances e preço da cota e leva o pagamento ao site da CAIXA.",
    "LotoHub Marketplace case study: a Next.js storefront that gathers lottery retailers' pools, shows odds and share price and sends the payment to CAIXA's site.",
  ),
  role: tx("Fundador · produto e engenharia", "Founder · product and engineering"),
  client: tx("Produto da Case, desenvolvido pela Ewzxyh Labs", "A Case product, built by Ewzxyh Labs"),
  period: tx("jun 2025 – atual", "Jun 2025 – present"),
  status: tx("No ar", "Live"),
  platform: tx("Vitrine pública na web", "Public web storefront"),
  links: [
    { label: "loteriamarketplace.com.br", url: "https://loteriamarketplace.com.br" },
    { label: tx("Bolões à venda, com filtros", "Pools on sale, with filters (Portuguese)"), url: "https://loteriamarketplace.com.br/boloes" },
    { label: tx("Para lotéricas: como aparecer na vitrine", "For retailers: how to be listed (Portuguese)"), url: "https://loteriamarketplace.com.br/para-lotericas" },
    { label: tx("LotoHub API, de onde vem o catálogo de bolões", "LotoHub API, where the pool catalog comes from"), url: "https://api.lotohub.com.br" },
  ],
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "MCP"],
  challenge: [
    tx(
      "Quem procura um bolão quer comparar prêmio, chances e preço da cota entre lotéricas antes de comprar. A lotérica, que já cadastra seus bolões na CAIXA, quer aparecer para esse apostador sem cadastrar tudo de novo em outro lugar.",
      "Someone looking for a pool wants to compare prize, odds and share price across retailers before buying. The retailer, who already registers its pools at CAIXA, wants to be seen by that buyer without entering everything again somewhere else.",
    ),
    tx(
      "A venda de apostas é da CAIXA e das lotéricas. A vitrine precisava informar e encaminhar sem vender cotas, sem receber pagamentos e sem pedir dados de cartão.",
      "Selling bets belongs to CAIXA and the retailers. The storefront had to inform and point the way without selling shares, taking payments or asking for card details.",
    ),
  ],
  solution: [
    tx(
      "O LotoHub Marketplace reúne os bolões publicados pelas lotéricas e mostra, em cada um, a loteria, o concurso, o dia do sorteio, o preço da cota, os jogos e quantas apostas simples ele vale. Quem usa são os apostadores, maiores de 18 anos, e as lotéricas, que aparecem com nome, cidade, CNPJ e código da unidade.",
      "LotoHub Marketplace gathers the pools retailers publish and shows, for each one, the game, the draw number, the draw day, the share price, the bets and how many single bets it is worth. It is used by buyers, aged 18 or over, and by retailers, listed with name, city, tax ID and unit code.",
    ),
    tx(
      "A lotérica cadastra o bolão na CAIXA; ele aparece no site que ela tem no LotoHub e, dali, na vitrine, sem novo cadastro. Cada bolão tem dois botões: Comprar na Caixa abre a página de bolões da lotérica no Loterias Online, onde o apostador entra na sua conta, escolhe o mesmo bolão e paga; Lotérica leva ao site dela. O comprovante fica na conta da CAIXA e a vitrine não recebe dinheiro.",
      "The retailer registers the pool at CAIXA; it appears on the retailer's LotoHub site and, from there, on the storefront, with nothing to enter again. Each pool has two buttons: Comprar na Caixa opens the retailer's pool page on Loterias Online, where the buyer signs in, picks the same pool and pays; Lotérica leads to the retailer's own site. The receipt stays in the buyer's CAIXA account and the storefront takes no money.",
    ),
  ],
  contributions: [
    tx("Produto e desenho da vitrine, do bolão ao botão de compra", "Product and design of the storefront, from the pool to the buy button"),
    tx("Leitura dos bolões publicados no LotoHub e na LotoHub API", "Reading the pools published on LotoHub and on the LotoHub API"),
    tx("Cálculo das chances de cada bolão em apostas simples", "Odds for every pool, counted in single bets"),
    tx("Busca e filtros por loteria, estado, lotérica, sorteio e preço", "Search and filters by game, state, retailer, draw and price"),
    tx("Páginas por loteria, dúvidas e blog, com versões em Markdown", "Pages per game, a help center and a blog, with Markdown versions"),
    tx("Conta do apostador compartilhada com os sites do LotoHub", "A buyer account shared with the LotoHub sites"),
  ],
  features: [
    {
      title: tx("Bolões lado a lado", "Pools side by side"),
      description: tx(
        "Preço da cota, números, jogos, cotas e chances de cada bolão, com a lotérica e a cidade.",
        "Share price, numbers, bets, shares and odds for every pool, with the retailer and the city.",
      ),
    },
    {
      title: tx("Chances em apostas simples", "Odds in single bets"),
      description: tx(
        "A vitrine conta quantas apostas simples o bolão cobre e mostra quantas vezes mais chances ele tem que uma aposta simples.",
        "The storefront counts how many single bets a pool covers and shows how many times the odds of one single bet it has.",
      ),
    },
    {
      title: tx("Dois caminhos de compra", "Two ways to buy"),
      description: tx(
        "Comprar na Caixa abre os bolões da lotérica no Loterias Online; Lotérica leva ao site ou ao WhatsApp dela.",
        "Comprar na Caixa opens the retailer's pools on Loterias Online; Lotérica leads to the retailer's site or WhatsApp.",
      ),
    },
    {
      title: tx("Filtros", "Filters"),
      description: tx(
        "Loteria, estado, lotérica, data do sorteio, preço máximo da cota e texto livre; os mesmos filtros valem na URL.",
        "Game, state, retailer, draw date, maximum share price and free text; the same filters work in the URL.",
      ),
    },
    {
      title: tx("Resultados e próximos sorteios", "Results and next draws"),
      description: tx(
        "Os últimos resultados de 9 loterias e o prêmio estimado do próximo concurso, atualizados a cada 15 minutos.",
        "The latest results of 9 games and the estimated prize of the next draw, updated every 15 minutes.",
      ),
    },
    {
      title: tx("Dúvidas e blog", "Help center and blog"),
      description: tx(
        "97 páginas de dúvidas sobre bolão e um blog, cada texto também em Markdown.",
        "97 help pages about pools and a blog, every text also in Markdown.",
      ),
    },
  ],
  engineering: [
    {
      title: tx("Duas fontes, uma lista", "Two sources, one list"),
      description: tx(
        "Os bolões das lotéricas com site no LotoHub vêm de uma função pública do banco do LotoHub; os das lotéricas listadas sem site vêm do catálogo nacional da LotoHub API. A lista é relida a cada 5 minutos.",
        "Pools from retailers with a LotoHub site come from a public function of LotoHub's database; pools from listed retailers without a site come from the LotoHub API's national catalog. The list is read again every 5 minutes.",
      ),
    },
    {
      title: tx("Ordem justa", "Fair order"),
      description: tx(
        "Os bolões são embaralhados e intercalados, uma lotérica por vez, para que uma lotérica com muitos bolões não ocupe o começo da lista.",
        "Pools are shuffled and interleaved, one retailer at a time, so a retailer with many pools does not take over the top of the list.",
      ),
    },
    {
      title: tx("Conformidade desde o desenho", "Compliance by design"),
      description: tx(
        "O site não vende cotas, não registra apostas e não recebe pagamentos: informa, mostra o aviso de 18 anos e encaminha ao site da CAIXA ou à lotérica.",
        "The site sells no shares, registers no bets and takes no payments: it informs, shows the 18+ notice and points to CAIXA's site or to the retailer.",
      ),
    },
    {
      title: tx("Legível por máquinas", "Readable by machines"),
      description: tx(
        "A lista de bolões também sai em Markdown, em RSS e em um widget para incorporar em outros sites; há llms.txt e dados estruturados nas páginas.",
        "The pool list is also served as Markdown, as RSS and as a widget to embed on other sites; there is an llms.txt and structured data on the pages.",
      ),
    },
    {
      title: tx("Blog por MCP", "Blog over MCP"),
      description: tx(
        "Um servidor MCP protegido por token deixa agentes de IA criarem e publicarem artigos, guardados em PostgreSQL.",
        "A token-protected MCP server lets AI agents create and publish articles, stored in PostgreSQL.",
      ),
    },
  ],
  highlights: [
    { value: tx("Na CAIXA", "At CAIXA"), label: tx("é onde a cota é paga; a vitrine não recebe dinheiro", "is where the share is paid; the storefront takes no money") },
    { value: "5 min", label: tx("entre cada leitura dos bolões publicados", "between reads of the published pools") },
    { value: "15 min", label: tx("entre cada atualização dos resultados", "between result updates") },
  ],
  media: capturedMedia("lotohub-marketplace", "LotoHub Marketplace", 13701),
}
