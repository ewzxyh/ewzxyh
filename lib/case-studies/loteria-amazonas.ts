import { capturedMedia, tx } from "./helpers"
import type { CaseStudy } from "./types"

export const loteriaAmazonas: CaseStudy = {
  slug: "loteria-amazonas",
  summary: tx(
    "Site da Loteria Amazonas | Rainha do Jogo, lotérica de Goiânia desde 1989: bolões oficiais da CAIXA com pedido pelo WhatsApp, hoje publicado na LotoHub com domínio próprio.",
    "Website for Loteria Amazonas | Rainha do Jogo, a lottery retailer in Goiânia since 1989: official CAIXA pools ordered on WhatsApp, now published on LotoHub on its own domain.",
  ),
  seoDescription: tx(
    "Estudo de caso da Loteria Amazonas: site de lotérica na LotoHub com bolões da CAIXA, pedido pelo WhatsApp, resultados, domínio próprio e Google Ads.",
    "Loteria Amazonas case study: a lottery retailer site on LotoHub with CAIXA pools, WhatsApp ordering, results, its own domain and Google Ads.",
  ),
  role: tx("Responsável técnico · site, automação e Google Ads", "Technical lead · site, automation and Google Ads"),
  client: "Loteria Amazonas (Rainha do Jogo)",
  period: tx("dez 2024 – atual", "Dec 2024 – present"),
  status: tx("No ar", "Live"),
  platform: tx("Site de lotérica na LotoHub, com domínio próprio", "Lottery retailer site on LotoHub, on its own domain"),
  links: [
    { label: "loteriaamazonas.com.br", url: "https://loteriaamazonas.com.br" },
    { label: tx("LotoHub, a plataforma do site", "LotoHub, the platform behind the site"), url: "https://lotohub.com.br" },
  ],
  stack: ["LotoHub", "Next.js", "Supabase", "Go", "WhatsApp", "Google Ads"],
  challenge: [
    tx(
      "Uma lotérica de Goiânia, aberta desde 1989, queria vender cotas de bolão para quem não vai até a loja. O cliente precisava ver os bolões do dia, o preço da cota e quantas cotas restam, e fazer o pedido pelo WhatsApp.",
      "A lottery retailer in Goiânia, open since 1989, wanted to sell pool shares to people who do not come to the store. Customers needed to see the day's pools, the share price and how many shares are left, and place the order on WhatsApp.",
    ),
  ],
  solution: [
    tx(
      "O site mostra os bolões à venda com o preço da cota, as cotas livres e quantas vezes mais chances que uma aposta simples, com filtros por preço, chances e cotas. O cliente escolhe o bolão, ou monta o pedido por loteria e quantidade de cotas, e a mensagem sai pronta para o WhatsApp. A lotérica confirma e manda a foto do recibo.",
      "The site lists the pools on sale with the share price, the shares left and how many times more chances than a single bet, with filters by price, chances and shares. Customers pick a pool, or build the order by lottery and number of shares, and the message is ready for WhatsApp. The retailer confirms and sends a photo of the receipt.",
    ),
    tx(
      "O site começou como um projeto próprio em Next.js e hoje é publicado pela LotoHub, no domínio da lotérica. Além dos bolões, traz os últimos resultados de 11 loterias, o horário de funcionamento com aberta ou fechada na hora, a página da Gisana, a Rainha do Jogo, e os bolões premiados dos últimos 30 dias. O site carrega a tag do Google Ads para medir as campanhas.",
      "The site started as a standalone Next.js project and is now published by LotoHub, on the retailer's domain. Besides the pools, it shows the latest results for 11 lotteries, opening hours with a live open or closed status, the page of Gisana, the Rainha do Jogo, and the winning pools of the last 30 days. The site loads the Google Ads tag to measure the campaigns.",
    ),
  ],
  contributions: [
    tx("Primeira versão do site, em Next.js", "First version of the site, in Next.js"),
    tx("Publicação na LotoHub com o domínio da lotérica", "Publishing on LotoHub under the retailer's domain"),
    tx("Vitrine de bolões com pedido pelo WhatsApp", "Pool storefront with WhatsApp ordering"),
    tx("Páginas da lotérica: Gisana, unidade em Goiânia e Mega da Virada", "Retailer pages: Gisana, the Goiânia store and Mega da Virada"),
    tx("Automação do atendimento", "Customer service automation"),
    tx("Google Ads e medição de conversões", "Google Ads and conversion tracking"),
  ],
  features: [
    {
      title: tx("Bolões à venda", "Pools on sale"),
      description: tx(
        "Preço da cota, cotas livres e quantas vezes mais chances que uma aposta simples, em cartões ou lista, com filtros.",
        "Share price, shares left and how many times more chances than a single bet, as cards or a list, with filters.",
      ),
    },
    {
      title: tx("Pedido pelo WhatsApp", "Ordering on WhatsApp"),
      description: tx(
        "O cliente escolhe a loteria e as cotas, e a mensagem sai pronta. A lotérica confirma e manda a foto do recibo.",
        "Customers pick the lottery and the shares, and the message is ready. The retailer confirms and sends a photo of the receipt.",
      ),
    },
    {
      title: tx("Resultados", "Results"),
      description: tx(
        "Últimos concursos de 11 loterias, com as faixas de prêmio, e conferência do jogo número a número.",
        "Latest draws for 11 lotteries, with the prize tiers, and a checker that compares a ticket number by number.",
      ),
    },
    {
      title: tx("Simulador de chances", "Odds simulator"),
      description: tx(
        "Mostra a chance de acerto conforme a quantidade de números do jogo.",
        "Shows the odds of winning for the number of picks in a ticket.",
      ),
    },
    {
      title: tx("A lotérica", "The retailer"),
      description: tx(
        "Endereço, horário com aberta ou fechada na hora, código da unidade, CNPJ e os bolões premiados dos últimos 30 dias.",
        "Address, opening hours with a live open or closed status, the unit code, the tax ID and the winning pools of the last 30 days.",
      ),
    },
    {
      title: tx("Gisana, a Rainha do Jogo", "Gisana, the Rainha do Jogo"),
      description: tx(
        "Página com o passo a passo de como ela lê um bolão e as reportagens do G1.",
        "A page with her steps for reading a pool and the G1 news stories.",
      ),
    },
  ],
  engineering: [
    {
      title: tx("Domínio próprio na LotoHub", "Own domain on LotoHub"),
      description: tx(
        "A aplicação da LotoHub atende loteriaamazonas.com.br. O endereço com www e rainhadojogo.com.br redirecionam para ele.",
        "The LotoHub application serves loteriaamazonas.com.br. The www address and rainhadojogo.com.br redirect to it.",
      ),
    },
    {
      title: tx("Dados oficiais por uma API em Go", "Official data through a Go API"),
      description: tx(
        "Bolões, cotas e resultados chegam da API da LotoHub, que sincroniza o Marketplace CAIXA.",
        "Pools, shares and results come from the LotoHub API, which syncs the CAIXA Marketplace.",
      ),
    },
    {
      title: tx("Legível por buscadores e IA", "Readable by search engines and AI"),
      description: tx(
        "Dados da lotérica em JSON-LD, um llms.txt com os bolões à venda e versão em Markdown de cada texto do blog.",
        "The retailer's details in JSON-LD, an llms.txt listing the pools on sale and a Markdown version of every blog post.",
      ),
    },
    {
      title: tx("Jogo responsável", "Responsible gaming"),
      description: tx(
        "Aviso de 18+ no rodapé e nos cartões de prêmio, e prêmios sempre marcados como estimados.",
        "An 18+ notice in the footer and on the prize cards, and prizes always marked as estimates.",
      ),
    },
  ],
  highlights: [
    { value: tx("Desde 1989", "Since 1989"), label: tx("como lotérica credenciada pela CAIXA em Goiânia", "as a CAIXA-accredited lottery retailer in Goiânia") },
    { value: "11", label: tx("loterias com resultados e faixas de prêmio", "lotteries with results and prize tiers") },
    { value: "WhatsApp", label: tx("recebe o pedido com a mensagem pronta", "receives the order as a ready-made message") },
  ],
  media: capturedMedia("loteria-amazonas", "Loteria Amazonas", 5436),
}
