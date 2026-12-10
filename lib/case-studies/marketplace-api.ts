import { tx } from "./helpers"
import type { CaseStudy } from "./types"

// LotoHub API, served at api.lotohub.com.br. Until 2026-11-09 it lived at api.loteriamarketplace.com.br/agencia, which now
// redirects. Everything below is printed on that site, its docs or its OpenAPI contract, or read in the product's source
// (checked on 2026-12-10).
export const marketplaceApi: CaseStudy = {
  slug: "marketplace-api",
  summary: tx(
    "Painel e API em que lotéricas cadastram suas ULs e acompanham cada bolão do marketplace da CAIXA, do primeiro registro ao resultado oficial, com o histórico guardado depois que o bolão sai da lista.",
    "A panel and API where lottery retailers register their units (ULs) and follow every pool on CAIXA's marketplace, from the first record to the official result, with the history kept after the pool leaves the list.",
  ),
  seoDescription: tx(
    "Estudo de caso da LotoHub API: painel e API em Go para lotéricas acompanharem bolões da CAIXA, com código por e-mail, histórico em SQLite e cobrança por UL.",
    "LotoHub API case study: a Go panel and API for lottery retailers to track CAIXA pools, with e-mail code sign-in, history in SQLite and per-unit billing.",
  ),
  role: tx("Fundador · produto e engenharia", "Founder · product and engineering"),
  client: tx("Produto LotoHub, desenvolvido pela Ewzxyh Labs", "A LotoHub product, built by Ewzxyh Labs"),
  period: tx("ago 2026 – atual", "Aug 2026 – present"),
  status: tx("Em produção, com cadastro aberto", "In production, with open sign-up"),
  platform: tx("Painel web, API REST e coleta automática", "Web panel, REST API and automatic collection"),
  links: [
    { label: "api.lotohub.com.br", url: "https://api.lotohub.com.br" },
    { label: tx("Documentação da API", "API docs (Portuguese)"), url: "https://api.lotohub.com.br/docs" },
    { label: tx("Preços por UL, com calculadora", "Pricing per unit, with a calculator (Portuguese)"), url: "https://api.lotohub.com.br/precos" },
    { label: tx("LotoHub Marketplace, a vitrine que lê esta API", "LotoHub Marketplace, the storefront that reads this API"), url: "https://loteriamarketplace.com.br" },
  ],
  stack: ["Go", "SQLite", "React", "TypeScript", "Tailwind CSS", "OpenAPI", "Stripe", "Docker"],
  challenge: [
    tx(
      "Os bolões que as lotéricas vendem no marketplace da CAIXA saem da lista quando encerram. Quem quer guardar os jogos, as cotas e o resultado de cada um precisa capturar esses dados enquanto o bolão ainda está à venda.",
      "The pools lottery retailers sell on CAIXA's marketplace leave the list once they close. Anyone who wants to keep the games, the shares and the result of each one has to capture that data while the pool is still on sale.",
    ),
    tx(
      "Quem tem várias ULs ou um sistema próprio precisa desses dados em um painel e em uma API, sem baixar o catálogo inteiro a cada consulta e pagando só pelas ULs que quer detalhar.",
      "Whoever runs several units or their own system needs that data in a panel and an API, without downloading the whole catalog on every read and paying only for the units they want detailed.",
    ),
  ],
  solution: [
    tx(
      "Na LotoHub API a lotérica cadastra a UL e o resto é automático. O número é conferido no catálogo nacional da CAIXA; depois cada bolão é detectado com as dezenas, as cotas disponíveis são acompanhadas e a captura final é guardada com o resultado oficial.",
      "In the LotoHub API the retailer registers the unit and the rest is automatic. The number is checked against CAIXA's national catalog; then each pool is detected with its numbers, the available shares are followed and the final capture is stored with the official result.",
    ),
    tx(
      "Os mesmos dados aparecem no painel, com o andamento de cada UL e a próxima tentativa, e na API em JSON, com chaves próprias e um feed de alterações por cursor. Criar a conta e cadastrar ULs não custa nada; o painel e a API abrem com o plano, a R$ 10,00 por UL ao mês ou R$ 500,00 pelo pacote de 100 ULs, e o valor aparece inteiro na página antes do cadastro.",
      "The same data shows up in the panel, with the progress of each unit and the next attempt, and in the API as JSON, with the account's own keys and a cursor feed of changes. Creating the account and registering units costs nothing; the panel and the API open with the plan, at R$ 10.00 per unit a month or R$ 500.00 for a pack of 100 units, and the full price is on the page before sign-up.",
    ),
  ],
  contributions: [
    tx("Coleta do catálogo nacional e duas capturas por bolão, inicial e final", "National catalog collection and two captures per pool, initial and final"),
    tx("Painel por UL com o progresso da captura e a próxima tentativa", "A per-unit panel with the capture progress and the next attempt"),
    tx("API REST com chaves próprias, feed por cursor e contrato OpenAPI 3.1", "A REST API with the account's own keys, a cursor feed and an OpenAPI 3.1 contract"),
    tx("Entrada sem senha, com código de 8 números ou botão por e-mail", "Passwordless sign-in with an 8-digit code or a button by e-mail"),
    tx("Planos por capacidade de ULs, com pagamento pela Stripe e cancelamento pelo painel", "Plans by unit capacity, with Stripe payments and cancellation from the panel"),
    tx("Portal de documentação com guias em Node.js, Python, Go e PHP", "A documentation portal with guides in Node.js, Python, Go and PHP"),
  ],
  features: [
    {
      title: tx("Painel por UL", "Panel per unit"),
      description: tx(
        "O que já foi detalhado em cada UL, o que falta e quando acontece a próxima tentativa.",
        "What has been detailed in each unit, what is missing and when the next attempt runs.",
      ),
    },
    {
      title: tx("API com chave própria", "API with your own key"),
      description: tx(
        "Chaves com validade de 1 a 365 dias para ler bolões, detalhes e resultados em JSON, com até 600 leituras por minuto.",
        "Keys valid for 1 to 365 days to read pools, details and results as JSON, with up to 600 reads a minute.",
      ),
    },
    {
      title: tx("Sincronização incremental", "Incremental sync"),
      description: tx(
        "O cursor de /v1/boloes/alteracoes devolve só os bolões novos ou alterados, sem baixar o catálogo inteiro.",
        "The cursor of /v1/boloes/alteracoes returns only new or changed pools, without downloading the whole catalog.",
      ),
    },
    {
      title: tx("Resultados e premiações", "Results and prizes"),
      description: tx(
        "As 11 modalidades oficiais, os locais premiados, o calendário de sorteios e os concursos especiais, no painel e na API.",
        "All 11 official games, the winning locations, the draw calendar and the special draws, in the panel and the API.",
      ),
    },
    {
      title: tx("Estatísticas e previsões", "Statistics and forecasts"),
      description: tx(
        "Padrões de dezenas, ganhadores, popularidade e modelos estatísticos sobre o histórico oficial de concursos.",
        "Number patterns, winners, popularity and statistical models over the official draw history.",
      ),
    },
    {
      title: tx("Documentação e prompt para IA", "Docs and an AI prompt"),
      description: tx(
        "Documentação interativa no Swagger, contrato OpenAPI e um prompt pronto para integrar com Claude Code, Cursor ou Copilot.",
        "Interactive docs in Swagger, an OpenAPI contract and a ready-made prompt to integrate with Claude Code, Cursor or Copilot.",
      ),
    },
  ],
  engineering: [
    {
      title: tx("Um binário em Go", "One Go binary"),
      description: tx(
        "A API e os coletores rodam no mesmo processo. O painel em React é compilado e embutido no binário, sem servidor Node em produção.",
        "The API and the collectors run in the same process. The React panel is compiled and embedded in the binary, with no Node server in production.",
      ),
    },
    {
      title: tx("Histórico em SQLite", "History in SQLite"),
      description: tx(
        "O resumo de um bolão ganha uma revisão só quando muda, e cada bolão guarda duas capturas de detalhe: a inicial e a final, feita depois do resultado oficial.",
        "A pool's summary gets a new revision only when it changes, and each pool keeps two detail captures: the initial one and the final one, taken after the official result.",
      ),
    },
    {
      title: tx("Dados com procedência", "Data with provenance"),
      description: tx(
        "Cada dado traz a data em que foi observado. Se a fonte sai do ar, a captura fica pendente e é retomada depois, sem inventar dados.",
        "Every value carries the time it was observed. If the source goes down, the capture stays pending and resumes later, never making data up.",
      ),
    },
    {
      title: tx("Capacidade por UL", "Capacity per unit"),
      description: tx(
        "As primeiras ULs cadastradas entram no detalhamento até a capacidade contratada; as demais continuam cadastradas, e reduzir o plano não apaga o histórico.",
        "The first registered units are detailed up to the contracted capacity; the others stay registered, and lowering the plan never deletes history.",
      ),
    },
    {
      title: tx("O build é o portão", "The build is the gate"),
      description: tx(
        "go vet, os testes em Go e os testes do painel rodam no build da imagem Docker. Se algum falha, a versão anterior continua no ar.",
        "go vet, the Go tests and the panel tests run in the Docker image build. If any of them fails, the previous version stays live.",
      ),
    },
  ],
  highlights: [
    { value: "11", label: tx("modalidades com resultado oficial e locais premiados", "games with official results and winning locations") },
    { value: "2", label: tx("capturas por bolão: inicial e final", "captures per pool: initial and final") },
    { value: "600/min", label: tx("leituras na API, o limite padrão por cliente", "API reads, the default limit per client") },
    { value: "R$ 5", label: tx("por UL no pacote de 100 ULs (R$ 10 avulsa)", "per unit in the 100-unit pack (R$ 10 on its own)") },
  ],
  media: {
    desktop: {
      src: "/projects/marketplace-api/agencia-desktop.webp",
      width: 2880,
      height: 1800,
      alt: tx("Página inicial da LotoHub API no computador", "LotoHub API home page on a desktop screen"),
    },
    mobile: {
      src: "/projects/marketplace-api/agencia-mobile.webp",
      width: 780,
      height: 1688,
      alt: tx("LotoHub API no celular", "LotoHub API on a phone"),
    },
    full: {
      src: "/projects/marketplace-api/agencia-full.webp",
      width: 1440,
      height: 7502,
      alt: tx("A página da LotoHub API inteira, do topo ao rodapé", "The whole LotoHub API page, top to bottom"),
    },
    og: "/projects/marketplace-api/agencia-og.jpg",
    extra: [
      {
        src: "/projects/marketplace-api/agencia-bolao.webp",
        width: 2400,
        height: 2842,
        alt: tx(
          "Linha do tempo de um bolão da Loteria Amazonas, o bolão em JSON na API e o progresso da captura por UL no painel",
          "Timeline of a Loteria Amazonas pool, the pool as JSON in the API and the capture progress per unit in the panel",
        ),
        caption: tx(
          "A vida de um bolão: a UL cadastrada, o bolão detectado, as cotas acompanhadas e a captura final, com o mesmo bolão na API e o andamento de cada UL no painel.",
          "A pool's life: the registered unit, the detected pool, the shares followed and the final capture, with the same pool in the API and each unit's progress in the panel.",
        ),
      },
      {
        src: "/projects/marketplace-api/agencia-login.webp",
        width: 2400,
        height: 1500,
        address: "api.lotohub.com.br/login",
        alt: tx("Tela de entrada por e-mail, ao lado de uma prévia do painel de lotéricas", "E-mail sign-in screen next to a preview of the retailers panel"),
        caption: tx(
          "Entrada sem senha: um código de 8 números e um botão chegam por e-mail; a conta nasce no primeiro acesso.",
          "Passwordless sign-in: an 8-digit code and a button arrive by e-mail; the account is created on first access.",
        ),
      },
      {
        src: "/projects/marketplace-api/agencia-preco.webp",
        width: 2400,
        height: 1874,
        alt: tx("Preço: o que o plano abre e a calculadora por quantidade de ULs", "Pricing: what the plan opens and the calculator by number of units"),
        caption: tx(
          "O preço calculado na página: R$ 10,00 por UL ao mês ou R$ 500,00 pelo pacote de 100 ULs, ao lado do que o plano abre.",
          "The price worked out on the page: R$ 10.00 per unit a month or R$ 500.00 for the 100-unit pack, next to what the plan opens.",
        ),
      },
    ],
    phones: [
      {
        src: "/projects/marketplace-api/agencia-mobile-bolao.webp",
        width: 780,
        height: 1688,
        alt: tx("A linha do tempo do bolão no celular", "The pool timeline on a phone"),
        caption: tx("A vida do bolão no celular", "A pool's life on a phone"),
      },
    ],
  },
}
