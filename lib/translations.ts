// Site copy. Portuguese and English are written here by hand; Spanish, Chinese and Japanese are translations of the
// English text, kept in lib/messages/*.json. Plain data (no "use client"): each root layout hands its own language to
// the client (app/root-document.tsx), and server code (markdown twins, llms.txt, JSON-LD) reads from here too.

import es from "./messages/es.json"
import ja from "./messages/ja.json"
import zhCN from "./messages/zh-CN.json"
import type { DocLocale, SiteLocale } from "./site"

export type Locale = SiteLocale

const ptBR = {
  // Navigation
  "nav.about": "Sobre",
  "nav.experience": "Experiência",
  "nav.projects": "Projetos",
  "nav.contact": "Contato",
  "nav.cta": "Falar comigo",
  "nav.home": "Enzo Yoshida, página inicial",
  "nav.openToWork": "Aberto a vagas e projetos",
  "nav.openMenu": "Abrir menu",
  "nav.closeMenu": "Fechar menu",
  "nav.main": "Principal",
  "nav.mobile": "Menu",
  "nav.language": "Idioma",
  "motion.pause": "Pausar animações",
  "motion.play": "Retomar animações",
  "skip.content": "Pular para o conteúdo",

  // Home: opening
  "hero.title.a": "Três ecossistemas em produção.",
  "hero.title.b": "Um engenheiro",
  "hero.sub":
    "Sou Enzo Yoshida, fundador do LotoHub e da Grapnel e cofundador da CasePay. Cuido do produto e da engenharia, da primeira conversa com o cliente à operação.",
  "hero.cta": "Ver os três ecossistemas",
  "hero.imageAlt": "Retrato de Enzo Yoshida",
  "hero.reel": "Telas reais dos três produtos",

  // Home: the three ecosystems
  "work.title": "Três produtos que viraram ecossistemas",
  "work.lede": "Web, app, API, pagamentos, IA e operação, do produto ao deploy.",
  "work.caseStudy": "Ler o estudo de caso",
  "work.live": "Ver no ar",
  "work.counted": "Números contados nos repositórios e no servidor em dezembro de 2026.",
  "work.scene": "Demonstração animada do produto",

  "work.lotohub.role": "Fundador · produto e engenharia",
  "work.lotohub.line": "Tudo da lotérica em um lugar: site, bolões, WhatsApp, redes sociais e gestão.",
  "work.lotohub.n1": "arquivos de teste",
  "work.lotohub.n2": "migrações de banco",
  "work.lotohub.n3": "rotinas agendadas",
  "work.lotohub.api": "LotoHub API",

  "work.casepay.role": "Cofundador · produto e engenharia",
  "work.casepay.line": "PIX direto na conta de quem vende, com CRM e aviso ao cliente no mesmo fluxo.",
  "work.casepay.n1": "provedores de pagamento",
  "work.casepay.n2": "commits",
  "work.casepay.n3": "arquivos de teste",
  "work.casepay.business": "CasePay Empresas",

  "work.grapnel.role": "Fundador · produto e engenharia",
  "work.grapnel.line": "Um link para toda a equipe no WhatsApp, e o mesmo WhatsApp ligado a agentes de IA por MCP ou API.",
  "work.grapnel.n1": "ferramentas MCP",
  "work.grapnel.n2": "operações de WhatsApp",
  "work.grapnel.n3": "idiomas na interface",
  "work.grapnel.agents": "Grapnel para agentes",
  "work.openbot.name": "OpenBot e operação",
  "work.openbot.role": "Infraestrutura e operação",
  "work.openbot.line": "O servidor que roda os três produtos, com deploy a cada push, alertas no WhatsApp e agentes de IA no OpenBot.",
  "work.openbot.n1": "agentes de IA no OpenBot",
  "work.openbot.n2": "deploys desde outubro",
  "work.openbot.n3": "contêineres no ar",

  // Home: the product scenes (the few real words inside each miniature)
  "scene.casepay.charge": "Cobrança PIX",
  "scene.casepay.waiting": "Aguardando",
  "scene.casepay.paid": "Pago",
  "scene.casepay.sales": "Vendas de hoje",
  "scene.casepay.notified": "Cliente avisado",
  "scene.grapnel.agent": "Agente",
  "scene.grapnel.customer": "Oi! Vocês abrem no sábado?",
  "scene.grapnel.reply": "Abrimos, sim: das 9h às 13h.",
  "scene.grapnel.done": "Respondido em 3 chamadas",
  "scene.ops.deploy": "Deploy",
  "scene.ops.live": "No ar",
  "scene.ops.agents": "Agentes no OpenBot",
  "scene.ops.g1": "Atendimento",
  "scene.ops.g2": "Estúdio do LotoHub",
  "scene.ops.g3": "Operação",
  "scene.lotohub.photo": "Foto do bolão",
  "scene.lotohub.reading": "Lendo a foto",
  "scene.lotohub.pool": "Bolão Mega-Sena",
  "scene.lotohub.quotas": "20 cotas",
  "scene.lotohub.publish": "Publicar no site",
  "scene.lotohub.published": "Publicado",

  // Home: the three roles
  "roles.title": "Onde eu me encaixo",
  "roles.ai.line": "Agentes e modelos em produção, com avaliação, custo e limites.",
  "roles.ai.b1": "Grapnel: 19 ferramentas MCP para um agente operar um WhatsApp de verdade.",
  "roles.ai.b2": "LotoHub: cada modelo entra por uma bancada de avaliação com juiz cego.",
  "roles.ai.b3": "CasePay: dados pessoais removidos antes do prompt, custo reservado por workspace e chamadas rastreadas.",
  "roles.product.line": "Do problema do cliente à tela, ao banco de dados e ao deploy.",
  "roles.product.b1": "Três SaaS criados do zero: produto, design, código, cobrança e suporte.",
  "roles.product.b2": "Opero o que entrego: logs por evento, alertas no WhatsApp e backups testados.",
  "roles.product.b3": "Web, app nativo, API pública e página de vendas no mesmo produto.",
  "roles.fde.line": "Dentro da operação do cliente até o sistema rodar sozinho.",
  "roles.fde.b1": "SELOESGO: entrei como designer, vi as artes sendo montadas uma a uma e automatizei a rotina para mais de 630 lotéricas.",
  "roles.fde.b2": "Liguei CAIXA, bancos, PIX e WhatsApp aos sistemas que lotéricas e agências já usavam.",
  "roles.fde.b3": "Na Case Agência Digital, lidero o desenvolvimento e coordeno a equipe de desenvolvedores.",

  // Home: other projects
  "more.title": "Mais trabalho",

  // Experience
  "experience.work": "Experiência",
  "experience.education": "Formação",
  "experience.status.inProgress": "Em andamento",
  "experience.status.upcoming": "Em breve",

  "experience.ewzxyh.role": "Fundador",
  "experience.ewzxyh.desc":
    "Meu estúdio de produto. Crio produtos próprios, como a Grapnel (distribuição de contatos e gestão de números de WhatsApp para equipes de vendas) e a Grapnel para agentes (WhatsApp para agentes de IA, por MCP e API), e desenvolvo sob medida para startups, empresas e empreendedores: MVPs, SaaS, dashboards, APIs, integrações e automações. Entre os trabalhos estão o LotoHub Marketplace, o site da Loteria Amazonas e a landing page da LorenzPay.",
  "experience.casepay.role": "Cofundador e engenheiro líder",
  "experience.casepay.desc":
    "Cofundei a CasePay, plataforma que gera cobranças PIX e boleto, confirma o pagamento automaticamente, avisa o cliente e registra tudo no CRM, com o dinheiro direto na conta de quem vende. Atende lotéricas e, com a CasePay Empresas, pequenas empresas. Desenvolvi o produto da primeira versão em Laravel à atual em Next.js: 13 provedores de pagamento, CRM com histórico por cliente, app para iOS e Android, API pública e IA para ler comprovantes e triar mensagens.",
  "experience.case.role": "Engenheiro de produto líder",
  "experience.case.desc":
    "Lidero o desenvolvimento do ecossistema de produtos da Case e coordeno a equipe de desenvolvedores. Criei o CaseZap (gestão de instâncias e links de WhatsApp com painel, métricas, leads e cobrança) e o Case Dashboard (hub que integra as plataformas da Case e de parceiros), além do site da Case, do site e das ferramentas da ChatCase, das duas frentes da CaseShop (bolões on-line e loja no WhatsApp) e de dezenas de sites e landing pages para clientes. Também gerencio o Google Ads, incluindo a certificação de jogos de azar que o Google exige para anunciar loterias.",
  "experience.lotohub.role": "Fundador",
  "experience.lotohub.desc":
    "Fundei e desenvolvo o LotoHub, que reúne tudo da lotérica em um lugar: site com bolões e resultados, WhatsApp que atende e cobra por PIX, redes sociais no automático, gestão de clientes e fechamento de caixa por foto. Os bolões entram por foto ou direto do Marketplace CAIXA, pela LotoHub API, em Go, que também atende lotéricas e outros sistemas. O LotoHub Marketplace reúne os bolões das lotéricas numa vitrine pública. Usado pela Case e por lotéricas parceiras.",
  "experience.seloesgo.role": "Product Engineer",
  "experience.seloesgo.desc":
    "Fui contratado como designer e percebi que as artes das lotéricas eram montadas uma a uma. Criei um sistema integrado à API da ConectaLot que gera e distribui as artes automaticamente para mais de 630 lotéricas em Goiás: o que levava horas passou a levar segundos.",
  "experience.loteria.role": "Product Engineer",
  "experience.loteria.desc":
    "Sou o responsável técnico pelo site da Loteria Amazonas (Rainha do Jogo), lotérica de Goiânia desde 1989. O site começou como projeto próprio em Next.js e hoje roda no LotoHub, com domínio próprio: vitrine de bolões oficiais com pedido pelo WhatsApp e resultados das loterias. Também gerencio o Google Ads com a certificação de jogos de azar.",
  "experience.lovtok.role": "Fundador",
  "experience.lovtok.desc":
    "E-commerce de bem-estar sexual e autocuidado. Cuido da operação de ponta a ponta: loja em WordPress, experiência de compra, design, campanhas no Google Ads e vendas.",

  "experience.edu.nbcc": "Pós-graduação em Cibersegurança",
  "experience.edu.puc": "Tecnólogo em Análise e Desenvolvimento de Sistemas",

  // Projects
  "projects.newTab": "abre em nova aba",

  // Project pages
  "case.back": "Todos os projetos",
  "case.visit": "Visitar site",
  "case.contactCta": "Quero um projeto assim",
  "case.role": "Papel",
  "case.client": "Cliente",
  "case.period": "Período",
  "case.status": "Status",
  "case.platform": "Plataforma",
  "case.stack": "Tecnologias",
  "case.highlights": "Destaques",
  "case.challenge": "O desafio",
  "case.solution": "A solução",
  "case.contributions": "O que eu fiz",
  "case.features": "Recursos",
  "case.engineering": "Como foi construído",
  "case.fullPage": "A página inteira",
  "case.fullPageHint": "Role para percorrer a página de cima a baixo.",
  "case.moreScreens": "Outras telas",
  "case.mobile": "No celular",
  "case.previous": "Projeto anterior",
  "case.next": "Próximo projeto",
  "case.internal": "Sistema interno: sem capturas públicas.",
  "case.study": "estudo de caso",

  // Contact
  "contact.title": "Uma vaga ou um projeto? Fale direto comigo.",
  "contact.home.title": "Vaga ou projeto? Fale direto comigo",
  "contact.lede": "Aberto a vagas e projetos. Remoto, em português ou inglês.",
  "contact.clients.cta": "Conversar no WhatsApp",
  "contact.hiring.cta": "Ver perfil no LinkedIn",
  "contact.email": "Enviar e-mail",

  // Gallery (the art grid before the contact panel)
  "gallery.knight": "Arte digital: cavaleiro com uma cruz diante de um incêndio",
  "gallery.husky": "Arte digital: husky sorrindo entre formas 3D",
  "gallery.keychain": "Arte digital: chaveiro cheio de miniaturas",
  "gallery.circuits": "Arte digital: símbolos ligados por trilhas de circuito",
  "gallery.horned": "Arte digital: figura com chifres segurando um buraco negro",
  "gallery.album": "Arte digital: rosto cromado diante de um sol, como capa de álbum",
  "gallery.chrome": "Arte digital: figura cromada entre formas 3D",

  // Footer

  // 404
  "notFound.title": "Página não encontrada",
  "notFound.description": "A página que você procura não existe ou mudou de endereço.",
  "notFound.backHome": "Voltar ao início",
}

export type TranslationKey = keyof typeof ptBR
export type Messages = Record<TranslationKey, string>

const enUS: Messages = {
  "nav.about": "About",
  "nav.experience": "Experience",
  "nav.projects": "Work",
  "nav.contact": "Contact",
  "nav.cta": "Get in touch",
  "nav.home": "Enzo Yoshida, home page",
  "nav.openToWork": "Open to roles and projects",
  "nav.openMenu": "Open menu",
  "nav.closeMenu": "Close menu",
  "nav.main": "Main",
  "nav.mobile": "Menu",
  "nav.language": "Language",
  "motion.pause": "Pause animations",
  "motion.play": "Play animations",
  "skip.content": "Skip to content",

  "hero.title.a": "Three ecosystems in production.",
  "hero.title.b": "One engineer",
  "hero.sub":
    "I'm Enzo Yoshida, founder of LotoHub and Grapnel and co-founder of CasePay. I own the product and the engineering, from the first customer conversation to running it in production.",
  "hero.cta": "See the three ecosystems",
  "hero.imageAlt": "Portrait of Enzo Yoshida",
  "hero.reel": "Real screens from the three products",

  "work.title": "Three products that grew into ecosystems",
  "work.lede": "Web, mobile, API, payments, AI and operations, from product to deployment.",
  "work.caseStudy": "Read the case study",
  "work.live": "See it live",
  "work.counted": "Numbers counted in the repositories and on the server in December 2026.",
  "work.scene": "Animated demo of the product",

  "work.lotohub.role": "Founder · product and engineering",
  "work.lotohub.line": "Everything a lottery retailer runs, in one place: website, lottery pools, WhatsApp, social media and management.",
  "work.lotohub.n1": "test files",
  "work.lotohub.n2": "database migrations",
  "work.lotohub.n3": "scheduled jobs",
  "work.lotohub.api": "LotoHub API",

  "work.casepay.role": "Co-founder · product and engineering",
  "work.casepay.line": "PIX straight into the seller's own bank account, with a CRM and customer notices in the same flow.",
  "work.casepay.n1": "payment providers",
  "work.casepay.n2": "commits",
  "work.casepay.n3": "test files",
  "work.casepay.business": "CasePay Empresas",

  "work.grapnel.role": "Founder · product and engineering",
  "work.grapnel.line": "One link for a whole sales team on WhatsApp, and the same WhatsApp connected to AI agents over MCP or an API.",
  "work.grapnel.n1": "MCP tools",
  "work.grapnel.n2": "WhatsApp operations",
  "work.grapnel.n3": "interface languages",
  "work.grapnel.agents": "Grapnel for agents",
  "work.openbot.name": "OpenBot and operations",
  "work.openbot.role": "Infrastructure and operations",
  "work.openbot.line": "The server that runs all three products, with a deploy on every push, WhatsApp alerts and AI agents on OpenBot.",
  "work.openbot.n1": "AI agents on OpenBot",
  "work.openbot.n2": "deploys since October",
  "work.openbot.n3": "containers running",

  "scene.casepay.charge": "PIX charge",
  "scene.casepay.waiting": "Waiting",
  "scene.casepay.paid": "Paid",
  "scene.casepay.sales": "Today's sales",
  "scene.casepay.notified": "Customer notified",
  "scene.grapnel.agent": "Agent",
  "scene.grapnel.customer": "Hi! Are you open on Saturday?",
  "scene.grapnel.reply": "Yes, we are: 9 am to 1 pm.",
  "scene.grapnel.done": "Answered in 3 calls",
  "scene.ops.deploy": "Deploy",
  "scene.ops.live": "Live",
  "scene.ops.agents": "Agents on OpenBot",
  "scene.ops.g1": "Customer service",
  "scene.ops.g2": "LotoHub studio",
  "scene.ops.g3": "Operations",
  "scene.lotohub.photo": "Photo of the pool",
  "scene.lotohub.reading": "Reading the photo",
  "scene.lotohub.pool": "Mega-Sena pool",
  "scene.lotohub.quotas": "20 shares",
  "scene.lotohub.publish": "Publish on the site",
  "scene.lotohub.published": "Published",

  "roles.title": "Where I fit",
  "roles.ai.line": "Agents and models in production, with evals, cost control and guardrails.",
  "roles.ai.b1": "Grapnel: 19 MCP tools that let an agent operate a real WhatsApp number.",
  "roles.ai.b2": "LotoHub: every model gets in through an eval bench with a blind judge.",
  "roles.ai.b3": "CasePay: personal data removed before the prompt, cost reserved per workspace and every call traced.",
  "roles.product.line": "From the customer's problem to the screen, the database and the deploy.",
  "roles.product.b1": "Three SaaS products built from scratch: product, design, code, billing and support.",
  "roles.product.b2": "I run what I ship: wide-event logs, alerts on WhatsApp and tested backups.",
  "roles.product.b3": "Web, native app, public API and landing page in the same product.",
  "roles.fde.line": "Inside the customer's operation until the system runs on its own.",
  "roles.fde.b1": "SELOESGO: I joined as a designer, saw artwork being assembled one by one and automated the routine for more than 630 lottery retailers.",
  "roles.fde.b2": "I connected CAIXA, banks, PIX and WhatsApp to the systems lottery retailers and agencies already used.",
  "roles.fde.b3": "At Case Agência Digital I lead development and coordinate the developer team.",

  "more.title": "More work",

  "experience.work": "Experience",
  "experience.education": "Education",
  "experience.status.inProgress": "In progress",
  "experience.status.upcoming": "Upcoming",

  "experience.ewzxyh.role": "Founder",
  "experience.ewzxyh.desc":
    "My product studio. I build my own products, such as Grapnel (contact distribution and WhatsApp number management for sales teams) and Grapnel for agents (WhatsApp for AI agents, over MCP and an API), and custom work for startups, companies and founders: MVPs, SaaS products, dashboards, APIs, integrations and automations. Work includes LotoHub Marketplace, the Loteria Amazonas website and the LorenzPay landing page.",
  "experience.casepay.role": "Co-founder and lead engineer",
  "experience.casepay.desc":
    "I co-founded CasePay, a platform that creates PIX and boleto charges, confirms payment automatically, notifies the customer and records everything in a CRM, with the money going straight into the seller's account. It serves lottery retailers and, through CasePay Empresas, small businesses. I built the product from the first version in Laravel to the current one in Next.js: 13 payment providers, a CRM with per-customer history, an iOS and Android app, a public API and AI that reads receipts and triages messages.",
  "experience.case.role": "Lead product engineer",
  "experience.case.desc":
    "I lead the development of Case's product ecosystem and coordinate the development team. I built CaseZap (WhatsApp instance and link management with a dashboard, analytics, leads and billing) and Case Dashboard (a hub that connects Case's and partners' platforms), plus Case's own website, ChatCase's website and tools, both sides of CaseShop (online lottery pools and a WhatsApp store) and dozens of websites and landing pages for clients. I also run Google Ads, including the gambling certification Google requires to advertise lotteries.",
  "experience.lotohub.role": "Founder",
  "experience.lotohub.desc":
    "I founded and build LotoHub, which puts everything a lottery retailer runs in one place: a website with pools and results, WhatsApp that replies and charges by PIX, automated social media, customer management and cash closing from a photo. Pools come in from a photo or straight from the CAIXA Marketplace through LotoHub API, in Go, which also serves retailers and other systems. LotoHub Marketplace gathers the retailers' pools in a public storefront. Used by Case and partner retailers.",
  "experience.seloesgo.role": "Product Engineer",
  "experience.seloesgo.desc":
    "I was hired as a designer and noticed that every lottery retailer's artwork was assembled by hand. I built a system on top of the ConectaLot API that generates and distributes the artwork automatically to more than 630 lottery retailers in Goiás, turning hours of work into seconds.",
  "experience.loteria.role": "Product Engineer",
  "experience.loteria.desc":
    "I am the technical lead for the website of Loteria Amazonas (Rainha do Jogo), a lottery retailer in Goiânia since 1989. The site started as a standalone Next.js project and now runs on LotoHub with its own domain: a storefront of official pools with orders on WhatsApp and the latest lottery results. I also run Google Ads under the gambling certification.",
  "experience.lovtok.role": "Founder",
  "experience.lovtok.desc":
    "An e-commerce store for sexual wellness and self-care. I run it end to end: the WordPress store, the shopping experience, design, Google Ads campaigns and sales.",

  "experience.edu.nbcc": "Postgraduate program in Cybersecurity",
  "experience.edu.puc": "Technologist degree in Systems Analysis and Development",

  "projects.newTab": "opens in a new tab",

  "case.back": "All projects",
  "case.visit": "Visit site",
  "case.contactCta": "I want a project like this",
  "case.role": "Role",
  "case.client": "Client",
  "case.period": "Period",
  "case.status": "Status",
  "case.platform": "Platform",
  "case.stack": "Stack",
  "case.highlights": "Highlights",
  "case.challenge": "The challenge",
  "case.solution": "The solution",
  "case.contributions": "What I did",
  "case.features": "Features",
  "case.engineering": "How it was built",
  "case.fullPage": "The whole page",
  "case.fullPageHint": "Scroll to move through the page from top to bottom.",
  "case.moreScreens": "More screens",
  "case.mobile": "On a phone",
  "case.previous": "Previous project",
  "case.next": "Next project",
  "case.internal": "Internal system: no public screenshots.",
  "case.study": "case study",

  "contact.title": "A role or a project? Talk to me directly.",
  "contact.home.title": "A role or a project? Talk to me directly",
  "contact.lede": "Open to roles and projects. Remote, in English or Portuguese.",
  "contact.clients.cta": "Chat on WhatsApp",
  "contact.hiring.cta": "View LinkedIn profile",
  "contact.email": "Send an email",

  // Gallery (the art grid before the contact panel)
  "gallery.knight": "Digital art: a knight holding a cross in front of a fire",
  "gallery.husky": "Digital art: a smiling husky among 3D shapes",
  "gallery.keychain": "Digital art: a keychain full of trinkets",
  "gallery.circuits": "Digital art: symbols joined by circuit traces",
  "gallery.horned": "Digital art: a horned figure holding a black hole",
  "gallery.album": "Digital art: a chrome face before a sun, like an album cover",
  "gallery.chrome": "Digital art: a chrome figure among 3D shapes",


  "notFound.title": "Page not found",
  "notFound.description": "The page you are looking for does not exist or has moved.",
  "notFound.backHome": "Back to home",
}

export const translations: Record<Locale, Messages> = { "pt-BR": ptBR, "en-US": enUS, es, "zh-CN": zhCN, ja }

// Copy that only the markdown twins, llms.txt and JSON-LD use, so it exists in the two hand-written languages only.
// Names between ** are printed in bold in the markdown twins.
export const docCopy = {
  "pt-BR": {
    "about.p1":
      "Sou **Enzo Hideki Yoshida**, AI Engineer, Product Engineer e Forward Deployed Engineer, fundador da **Ewzxyh Labs**. Há mais de 5 anos transformo operações manuais em produtos digitais: entendo o processo, desenho a solução e escrevo o código, do banco de dados à interface.",
    "about.p2":
      "Fundei três ecossistemas que estão em produção e cuido do produto e da engenharia de cada um. O **LotoHub** reúne tudo da lotérica em um lugar, a **CasePay** junta PIX direto na conta, CRM e aviso ao cliente, e a **Grapnel** distribui os contatos de cada campanha entre os vendedores no WhatsApp e liga esse mesmo WhatsApp a agentes de IA por MCP ou API. A automação da **SELOESGO** gera as artes de mais de 630 lotéricas em segundos.",
    "about.p3":
      "Construo quase tudo com **Next.js**, **TypeScript**, **Go** e **PostgreSQL**, e cuido também do que fica por trás da interface: APIs, pagamentos, integrações, IA e deploy. Desde setembro de 2026 faço pós-graduação em Cibersegurança na NBCC, no Canadá, e sigo atendendo projetos remotos.",
    "services.title": "Da ideia à operação",
    "services.description":
      "Enzo Yoshida lidera a Ewzxyh Labs para criar produtos e sistemas sob medida, unindo visão de produto, design e engenharia.",
    "services.products": "MVPs e SaaS",
    "services.products.desc": "Produtos digitais completos para validar, lançar e evoluir novas operações.",
    "services.systems": "Dashboards e integrações",
    "services.systems.desc": "Painéis e conexões entre sistemas para centralizar dados, pagamentos e decisões.",
    "services.automation": "Automação operacional",
    "services.automation.desc": "Fluxos que substituem tarefas manuais por processos rápidos, rastreáveis e escaláveis.",
  },
  "en-US": {
    "about.p1":
      "I'm **Enzo Hideki Yoshida**, an AI Engineer, Product Engineer and Forward Deployed Engineer, and the founder of **Ewzxyh Labs**. For more than 5 years I have been turning manual operations into digital products: I learn the process, design the solution and write the code, from the database to the interface.",
    "about.p2":
      "I founded three ecosystems that are in production and I own the product and the engineering of each. **LotoHub** puts everything a lottery retailer runs in one place, **CasePay** brings PIX straight into the seller's account together with a CRM and customer notices, and **Grapnel** spreads each campaign's contacts across a sales team on WhatsApp and connects that same WhatsApp to AI agents over MCP or an API. The **SELOESGO** automation generates artwork for more than 630 lottery retailers in seconds.",
    "about.p3":
      "I build almost everything with **Next.js**, **TypeScript**, **Go** and **PostgreSQL**, and I also own what sits behind the interface: APIs, payments, integrations, AI and deployment. Since September 2026 I have been in a postgraduate program in Cybersecurity at NBCC in Canada, and I keep taking on remote projects.",
    "services.title": "From idea to operation",
    "services.description":
      "Enzo Yoshida leads Ewzxyh Labs to build custom products and systems by combining product thinking, design, and engineering.",
    "services.products": "MVPs and SaaS",
    "services.products.desc": "Complete digital products to validate, launch, and evolve new operations.",
    "services.systems": "Dashboards and integrations",
    "services.systems.desc": "Interfaces and system connections that centralize data, payments, and decisions.",
    "services.automation": "Operational automation",
    "services.automation.desc": "Workflows that replace manual tasks with fast, traceable, and scalable processes.",
  },
} satisfies Record<DocLocale, Record<string, string>>

export type DocCopyKey = keyof (typeof docCopy)["pt-BR"]
