import { capturedMedia, tx } from "./helpers"
import type { CaseStudy } from "./types"

export const seloesgo: CaseStudy = {
  slug: "seloesgo",
  summary: tx(
    "Sistemas para a SELOESGO, o sindicato dos lotéricos de Goiás: a automação que gera as artes de mais de 630 lotéricas e a página onde o lotérico pede material de divulgação e paga por PIX.",
    "Systems for SELOESGO, the lottery retailers' association in Goiás: the automation that generates artwork for more than 630 retailers and the page where a retailer orders promotional material and pays by PIX.",
  ),
  seoDescription: tx(
    "Estudo de caso da SELOESGO: automação de artes para mais de 630 lotéricas e uma página de pedidos de material com PIX, WhatsApp e painel, em Bun e SQLite.",
    "SELOESGO case study: artwork automation for 630+ lottery retailers and a material order page with PIX, WhatsApp and an admin panel, on Bun and SQLite.",
  ),
  role: tx("Product Engineer · começou como designer", "Product Engineer · started as a designer"),
  client: "SELOESGO",
  period: tx("set 2021 – atual", "Sep 2021 – present"),
  status: tx("No ar · painel com login", "Live · admin panel behind sign-in"),
  platform: tx("Página de pedidos, painel admin e automação de artes", "Order page, admin panel and artwork automation"),
  links: [{ label: "seloesgo.loteriaamazonas.com.br", url: "https://seloesgo.loteriaamazonas.com.br" }],
  stack: ["Bun", "TypeScript", "SQLite", "PIX", "Cloudflare Turnstile", "Docker", "ConectaLot API"],
  challenge: [
    tx(
      "Fui contratado como designer. Cada lotérica atendida precisava das suas artes de divulgação, e elas eram montadas uma a uma. Com centenas de lotéricas, a rotina tomava horas e não tinha como crescer.",
      "I was hired as a designer. Every lottery retailer needed its own promotional artwork, assembled one by one. With hundreds of retailers, the routine took hours and could not grow.",
    ),
    tx(
      "A rotina seguinte era o pedido de material de divulgação, como windbanner, banner, adesivo e cartaz. Combinar item, valor e pagamento tomava uma conversa longa no WhatsApp, e muitos lotéricos têm pouca familiaridade com tecnologia.",
      "The next routine was ordering promotional material, such as wind banners, banners, stickers and posters. Agreeing on items, price and payment took a long WhatsApp conversation, and many retailers are not comfortable with technology.",
    ),
  ],
  solution: [
    tx(
      "Em vez de acelerar o trabalho manual, construí um sistema integrado à API da ConectaLot que gera as artes e as distribui automaticamente. O que levava horas passou a levar segundos, para mais de 630 lotéricas em Goiás.",
      "Instead of speeding up the manual work, I built a system on top of the ConectaLot API that generates the artwork and distributes it automatically. What took hours now takes seconds, for more than 630 retailers in Goiás.",
    ),
    tx(
      "Em novembro de 2026 entrou no ar a página de pedidos. O lotérico escolhe o material, informa o CNPJ, confere o resumo e recebe o PIX copia e cola com QR Code, sem cadastro nem senha. Depois de pagar, envia o comprovante pelo WhatsApp com o pedido já escrito e retira o material na Loteria Amazonas, em Goiânia. A SELOESGO confere o pagamento e muda o status em um painel.",
      "The order page went live in November 2026. The retailer picks the material, enters the company tax ID (CNPJ), checks the summary and gets a PIX copy-and-paste code with a QR code, with no sign-up or password. After paying, they send the receipt on WhatsApp with the order already written and pick the material up at Loteria Amazonas, in Goiânia. SELOESGO checks the payment and changes the status in a panel.",
    ),
  ],
  contributions: [
    tx("Ver a oportunidade a partir do próprio trabalho de design", "Spotting the opportunity from inside the design work"),
    tx("Integração com a API da ConectaLot", "Integration with the ConectaLot API"),
    tx("Geração automática das artes", "Automatic artwork generation"),
    tx("Distribuição para as lotéricas", "Distribution to the retailers"),
    tx("Operação e evolução do sistema desde 2021", "Running and evolving the system since 2021"),
    tx("Página de pedidos de material com PIX, WhatsApp e painel admin", "Material order page with PIX, WhatsApp and an admin panel"),
  ],
  features: [
    {
      title: tx("Dados da ConectaLot", "ConectaLot data"),
      description: tx("As informações vêm direto da API, sem digitação.", "Information comes straight from the API, with no retyping."),
    },
    {
      title: tx("Artes geradas", "Generated artwork"),
      description: tx("Cada lotérica recebe as suas artes prontas.", "Every retailer gets its own finished artwork."),
    },
    {
      title: tx("Distribuição automática", "Automatic distribution"),
      description: tx("As artes chegam às lotéricas sem envio manual.", "Artwork reaches the retailers without manual sending."),
    },
    {
      title: tx("Pedido em 4 passos", "Order in 4 steps"),
      description: tx(
        "Material, dados da lotérica, resumo e PIX, um passo por tela. O CNPJ preenche o nome da lotérica, a letra é grande e não há cadastro nem senha.",
        "Material, retailer details, summary and PIX, one step per screen. The tax ID fills in the retailer's name, the type is large and there is no sign-up or password.",
      ),
    },
    {
      title: tx("PIX e comprovante", "PIX and receipt"),
      description: tx(
        "PIX copia e cola com QR Code no valor do pedido. Depois de pagar, o WhatsApp abre com o pedido escrito, pronto para anexar o comprovante.",
        "A PIX copy-and-paste code with a QR code for the order total. After paying, WhatsApp opens with the order written, ready for the receipt to be attached.",
      ),
    },
    {
      title: tx("Painel de pedidos", "Order panel"),
      description: tx(
        "Pedidos por status, do pagamento à retirada, busca por número, nome ou CNPJ, catálogo de produtos e as sugestões enviadas pelos lotéricos.",
        "Orders by status, from payment to pickup, search by number, name or tax ID, the product catalog and the suggestions retailers send.",
      ),
    },
  ],
  engineering: [
    {
      title: tx("A API como fonte da verdade", "The API as the source of truth"),
      description: tx(
        "A ConectaLot já tinha os dados; o sistema consome a API em vez de copiar informação à mão.",
        "ConectaLot already held the data; the system reads its API instead of copying information by hand.",
      ),
    },
    {
      title: tx("Imagens geradas por código", "Images generated in code"),
      description: tx(
        "As artes são produzidas a partir dos dados de cada lotérica, com o mesmo padrão visual para todas.",
        "Artwork is produced from each retailer's data, with the same visual standard for all of them.",
      ),
    },
    {
      title: tx("PIX gerado em código", "PIX built in code"),
      description: tx(
        "O código copia e cola segue o padrão BR Code do Banco Central, com valor, identificador do pedido e CRC-16, e o QR Code sai em SVG. Não há integração bancária: a conferência do pagamento é manual, no painel.",
        "The copy-and-paste code follows the Central Bank's BR Code standard, with the amount, an order identifier and a CRC-16, and the QR code is rendered as SVG. There is no bank integration: payments are checked by hand in the panel.",
      ),
    },
    {
      title: tx("Pedido que não duplica", "Orders that do not duplicate"),
      description: tx(
        "Cada envio leva uma chave de idempotência guardada no aparelho. Toque duplo, internet que cai ou pedido refeito na mesma hora devolvem o pedido que já existe. Três testes cobrem a regra.",
        "Each submission carries an idempotency key kept on the device. A double tap, a dropped connection or the same order redone within the hour return the order that already exists. Three tests cover the rule.",
      ),
    },
    {
      title: tx("Um contêiner, uma dependência", "One container, one dependency"),
      description: tx(
        "Servidor HTTP do Bun com SQLite embutido e HTML, CSS e TypeScript sem framework de UI. Só há uma dependência de runtime, a que gera o QR Code. Há limite de tentativas por IP e Cloudflare Turnstile no formulário de sugestões.",
        "Bun's HTTP server with embedded SQLite and HTML, CSS and TypeScript with no UI framework. The only runtime dependency draws the QR code. Requests are rate limited per IP and the suggestion form uses Cloudflare Turnstile.",
      ),
    },
  ],
  highlights: [
    { value: "630+", label: tx("lotéricas em Goiás", "lottery retailers in Goiás") },
    { value: tx("Horas → segundos", "Hours → seconds"), label: tx("tempo para produzir as artes", "time to produce the artwork") },
    { value: tx("4 passos", "4 steps"), label: tx("do material ao PIX, sem cadastro nem senha", "from material to PIX, with no sign-up or password") },
    { value: "56 px", label: tx("de altura mínima nos botões da página de pedidos", "minimum button height on the order page") },
  ],
  media: capturedMedia("seloesgo", "SELOESGO", 3942),
}
