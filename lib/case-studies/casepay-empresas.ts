import { capturedMedia, tx } from "./helpers"
import type { CaseStudy } from "./types"

export const casepayEmpresas: CaseStudy = {
  slug: "casepay-empresas",
  summary: tx(
    "PIX direto na conta, checkout, gateways, CRM, WhatsApp e e-mail num painel só, para pequenas empresas, MEIs e autônomos.",
    "PIX straight into the bank account, checkout, gateways, a CRM, WhatsApp and email in one panel, for small businesses, sole proprietors (MEIs) and the self-employed.",
  ),
  seoDescription: tx(
    "Estudo de caso da CasePay Empresas: PIX com baixa automática, checkout, produtos e gateways num painel para pequenas empresas, em Next.js e Supabase.",
    "CasePay Empresas case study: PIX with automatic confirmation, checkout, products and gateways in one panel for small businesses, on Next.js and Supabase.",
  ),
  role: tx("Cofundador · produto e engenharia", "Co-founder · product and engineering"),
  client: tx("Produto próprio, com sócios", "Own product, with partners"),
  period: tx("dez 2026 – atual", "Dec 2026 – present"),
  status: tx("No ar", "Live"),
  platform: tx("App web + site", "Web app + website"),
  links: [
    { label: "empresas.casepay.com.br", url: "https://empresas.casepay.com.br" },
    {
      label: tx("Dúvidas sobre PIX e cobrança para pequenas empresas", "Help center for small businesses (Portuguese)"),
      url: "https://empresas.casepay.com.br/duvidas",
    },
    {
      label: tx("Documentação: gateways, pedidos e webhooks", "Docs: gateways, orders and webhooks (Portuguese)"),
      url: "https://negocios.casepay.com.br/docs/empresas/comecar",
    },
  ],
  stack: ["Next.js", "TypeScript", "Supabase", "Stripe", "Vite", "Coolify"],
  challenge: [
    tx(
      "Um pequeno negócio que recebe por PIX na chave confere comprovante por print, um a um. Para vender pela internet, junta um gateway, um checkout, uma lista de clientes e o WhatsApp, cada um num lugar.",
      "A small business that takes PIX on its key checks receipt screenshots one by one. To sell online it pieces together a gateway, a checkout, a customer list and WhatsApp, each in a different place.",
    ),
    tx(
      "A CasePay já fazia a cobrança com baixa automática para lotéricas. Faltava uma versão sem bolão, fiado e sistemas de lotérica, com o que uma empresa usa: produto, checkout e gateway.",
      "CasePay already handled charges with automatic confirmation for lottery retailers. What was missing was a version without pools, store credit and lottery systems, with what a business uses: products, checkout and gateways.",
    ),
  ],
  solution: [
    tx(
      "A CasePay Empresas é a mesma plataforma em outro endereço, negocios.casepay.com.br, com outras telas. É feita para prestadores de serviço, clínicas, oficinas, comércio local, infoprodutores e escritórios. A empresa conecta a conta no Sicoob ou na Cora e recebe o PIX direto nela, com baixa automática e R$ 0 por PIX na CasePay. Para cartão e boleto, conecta AbacatePay, Stripe, Woovi, Mercado Pago ou Asaas no mesmo painel.",
      "CasePay Empresas is the same platform at another address, negocios.casepay.com.br, with different screens. It is made for service providers, clinics, repair shops, local retail, digital-product sellers and offices. The business connects its Sicoob or Cora account and receives PIX straight into it, confirmed automatically and with no CasePay fee per PIX. For cards and boleto, it connects AbacatePay, Stripe, Woovi, Mercado Pago or Asaas in the same panel.",
    ),
    tx(
      "As vendas saem por links de pagamento ou por produtos com página de vendas e checkout. Clientes, WhatsApp e e-mail no domínio da empresa ficam no mesmo lugar. O plano é um só, o Pro, de R$ 179 por mês ou R$ 999 por ano. Cadastro e conexão das contas são grátis até o primeiro PIX.",
      "Sales go out through payment links or through products with a sales page and checkout. Customers, WhatsApp and email on the company's own domain live in the same place. There is one plan, Pro, at R$ 179 a month or R$ 999 a year. Signing up and connecting the accounts is free until the first PIX.",
    ),
  ],
  contributions: [
    tx(
      "Vertical de empresas sobre a plataforma das lotéricas, no mesmo código e banco de dados",
      "The business vertical on top of the lottery platform, on the same code and database",
    ),
    tx(
      "Conexões de banco e de gateway num núcleo único de pagamentos",
      "Bank and gateway connections in a single payments core",
    ),
    tx("Produtos, checkout, cupons, order bump e pedidos", "Products, checkout, coupons, order bump and orders"),
    tx("Sandbox, API v1, webhooks e documentação", "Sandbox, v1 API, webhooks and documentation"),
    tx(
      "Site empresas.casepay.com.br, com preços, calculadoras e central de dúvidas",
      "The empresas.casepay.com.br site, with pricing, calculators and a help center",
    ),
  ],
  features: [
    {
      title: tx("PIX direto na conta", "PIX straight into the account"),
      description: tx(
        "No Sicoob, sem certificado mTLS manual e com liquidação na hora (D+0). Na Cora, com o certificado gerado pela empresa, PIX a partir de R$ 5,00 e boleto com PIX.",
        "On Sicoob, with no manual mTLS certificate and same-day settlement (D+0). On Cora, with the certificate the business generates, PIX from R$ 5.00 and boleto with PIX.",
      ),
    },
    {
      title: tx("Gateways no mesmo painel", "Gateways in the same panel"),
      description: tx(
        "AbacatePay, Stripe, Woovi, Mercado Pago e Asaas para PIX, boleto e cartão. Nesses, vale a taxa de cada gateway.",
        "AbacatePay, Stripe, Woovi, Mercado Pago and Asaas for PIX, boleto and cards. On those, each gateway's own fee applies.",
      ),
    },
    {
      title: tx("Produtos e checkout", "Products and checkout"),
      description: tx(
        "Produtos físicos ou digitais, com estoque, frete e até 50 variações. O checkout tem cupom, desconto no PIX e order bump.",
        "Physical or digital products, with stock, shipping and up to 50 variations. The checkout has coupons, a PIX discount and an order bump.",
      ),
    },
    {
      title: tx("Links de pagamento", "Payment links"),
      description: tx(
        "Para a cobrança avulsa, sem cadastrar produto.",
        "For one-off charges, with no product to register.",
      ),
    },
    {
      title: tx("CRM, WhatsApp e e-mail", "CRM, WhatsApp and email"),
      description: tx(
        "Clientes importados de CSV, vCard, Google Contatos ou WhatsApp, 1 número de WhatsApp incluso e e-mail transacional no domínio da empresa.",
        "Customers imported from CSV, vCard, Google Contacts or WhatsApp, one WhatsApp number included and transactional email on the company's own domain.",
      ),
    },
    {
      title: tx("Para quem integra", "For developers"),
      description: tx(
        "Sandbox com simulação de pagamento, API REST v1, webhooks assinados com HMAC-SHA256 e contrato OpenAPI.",
        "A sandbox with simulated payments, a v1 REST API, webhooks signed with HMAC-SHA256 and an OpenAPI contract.",
      ),
    },
  ],
  engineering: [
    {
      title: tx("Duas verticais, um código", "Two verticals, one codebase"),
      description: tx(
        "O endereço de acesso decide a vertical: negocios.casepay.com.br abre a de empresas, meu.casepay.com.br a de lotéricas. Código, banco de dados e núcleo de pagamentos são os mesmos.",
        "The address decides the vertical: negocios.casepay.com.br opens the business one, meu.casepay.com.br the lottery one. Code, database and payments core are the same.",
      ),
    },
    {
      title: tx("O que muda em relação às lotéricas", "What changes from the lottery product"),
      description: tx(
        "Saem bolões, fiado, LotoHub e DouraSoft. Entram produtos, checkouts e pedidos. O plano inclui 1 número de WhatsApp em vez de 5, e a vertical de empresas não usa IA.",
        "Pools, store credit, LotoHub and DouraSoft go out. Products, checkouts and orders come in. The plan includes one WhatsApp number instead of five, and the business vertical uses no AI.",
      ),
    },
    {
      title: tx("Um manifesto por provedor", "One manifest per provider"),
      description: tx(
        "Cada banco ou gateway declara formas de pagamento, valor mínimo e máximo, parcelas, cancelamento e devolução. A cobrança inválida é recusada antes de chegar ao provedor, e a baixa de pedido, cobrança avulsa e boleto passa pelo mesmo ponto. Itaú, Banco do Brasil, Santander, Sicredi, Bradesco e Inter entraram pelo mesmo caminho.",
        "Each bank or gateway declares payment methods, minimum and maximum amounts, installments, cancellation and refunds. An invalid charge is refused before it reaches the provider, and settlement of orders, one-off charges and boletos goes through the same point. Itaú, Banco do Brasil, Santander, Sicredi, Bradesco and Inter came in the same way.",
      ),
    },
    {
      title: tx("Sandbox com chave de teste", "A sandbox with a test key"),
      description: tx(
        "Cada conta tem um gêmeo de sandbox, sem dinheiro de verdade. A integração usa a mesma API com uma chave sk_test_, simula o pagamento e recebe o webhook.",
        "Every account has a sandbox twin with no real money. An integration uses the same API with an sk_test_ key, simulates the payment and receives the webhook.",
      ),
    },
    {
      title: tx("Site isolado do das lotéricas", "A site isolated from the lottery one"),
      description: tx(
        "Os dois sites saem do mesmo repositório, cada um com o próprio conteúdo. O build falha se uma página do site de empresas trouxer um termo de lotérica.",
        "Both sites come out of the same repository, each with its own content. The build fails if a page of the business site carries a lottery term.",
      ),
    },
  ],
  highlights: [
    { value: "R$ 0", label: tx("por PIX na CasePay, no Sicoob e na Cora", "per PIX at CasePay, on Sicoob and Cora") },
    { value: "13", label: tx("provedores no mesmo painel: 8 bancos e 5 gateways", "providers in the same panel: 8 banks and 5 gateways") },
    { value: "R$ 179", label: tx("por mês no plano Pro, ou R$ 999 por ano", "per month on the Pro plan, or R$ 999 a year") },
    { value: tx("7 dias", "7 days"), label: tx("de garantia na primeira contratação", "money-back guarantee on the first purchase") },
  ],
  media: capturedMedia("casepay-empresas", "CasePay Empresas", 5496),
}
