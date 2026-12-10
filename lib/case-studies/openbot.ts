import { tx } from "./helpers"
import type { CaseStudy } from "./types"

// Facts read on the server on 10 Dec 2026 (OpenBot's agent API, the Coolify and GlitchTip databases, systemd, docker).
// OpenBot is a third-party product (Nightly Labs) that Enzo installs and runs: the copy says "runs", never "built".
// The one screen is OpenBot's agent list, from Enzo's own capture (10 Dec 2026); the Coolify and GlitchTip panels stay
// out, since they show customer names and internal domains on the first screen.
export const openbot: CaseStudy = {
  slug: "openbot",
  summary: tx(
    "O servidor onde rodam a CasePay, o LotoHub e a Grapnel, que eu opero: deploy a cada push, checagens agendadas, alertas no WhatsApp, backups testados e 35 agentes de IA no OpenBot.",
    "The server that runs CasePay, LotoHub and Grapnel, which I operate: a deploy on every push, scheduled checks, WhatsApp alerts, tested backups and 35 AI agents on OpenBot.",
  ),
  seoDescription: tx(
    "OpenBot e operação: 35 agentes de IA, 2.403 deploys desde outubro de 2026, checagens agendadas, alertas e backups no servidor da CasePay, do LotoHub e da Grapnel.",
    "OpenBot and operations: 35 AI agents, 2,403 deploys since October 2026, scheduled checks, alerts and backups on the server behind CasePay, LotoHub and Grapnel.",
  ),
  role: tx("Infraestrutura e operação", "Infrastructure and operations"),
  client: tx("Ewzxyh Labs, para os próprios produtos", "Ewzxyh Labs, for its own products"),
  period: tx("out 2026 – atual", "Oct 2026 – present"),
  status: tx("No ar", "Live"),
  platform: tx("Servidor dedicado com Coolify e Docker", "Dedicated server with Coolify and Docker"),
  links: [],
  stack: ["OpenBot", "Coolify", "Docker", "Supabase", "PostgreSQL", "GlitchTip", "PostHog", "restic", "Cloudflare R2"],
  challenge: [
    tx(
      "Três produtos com site, app, API, filas e renderização de vídeo precisam ficar no ar o dia todo. Cada mudança tem de chegar à produção sem quebrar o que já funciona, e um erro precisa chegar a quem resolve antes de um cliente reclamar.",
      "Three products with websites, apps, APIs, queues and video rendering have to stay up all day. Every change has to reach production without breaking what already works, and an error has to reach whoever fixes it before a customer complains.",
    ),
    tx(
      "Ao redor dos produtos, o atendimento, a produção de conteúdo e o acompanhamento dos concursos da CAIXA se repetem todos os dias.",
      "Around the products, customer service, content production and following CAIXA's draws repeat every day.",
    ),
  ],
  solution: [
    tx(
      "Desde o fim de outubro de 2026, um servidor dedicado com 16 vCPUs e 62 GB de RAM roda tudo em contêineres: 22 apps e 3 bancos no Coolify, as três stacks Supabase dos produtos e o OpenBot, 94 contêineres ao todo. Cada push na branch principal vira um build, e o build é o único portão: testes, go vet e lint rodam dentro dele, e se ele falha a versão anterior continua no ar.",
      "Since late October 2026, a dedicated server with 16 vCPUs and 62 GB of RAM runs everything in containers: 22 apps and 3 databases on Coolify, the products' three Supabase stacks and OpenBot, 94 containers in all. Every push to the main branch becomes a build, and the build is the only gate: tests, go vet and lint run inside it, and if it fails the previous version stays up.",
    ),
    tx(
      "No OpenBot, uma plataforma de agentes de IA da Nightly Labs que instalei e opero no servidor, rodam 35 agentes: o atendimento nos sites, o estúdio que faz os vídeos e stories do LotoHub, a revisão de redes e anúncios, o Vigia dos concursos da CAIXA e a operação, com um orquestrador central. A revisão de memória e o aprendizado de skills ficam desligados, para que os bots públicos não guardem dados de clientes.",
      "OpenBot, an AI agent platform by Nightly Labs that I installed and run on the server, hosts 35 agents: customer service on the websites, the studio that makes LotoHub's videos and stories, social and ad review, the CAIXA draw watcher and operations, with a central orchestrator. Memory review and skill learning are off, so the public bots keep no customer data.",
    ),
    tx(
      "As checagens lentas rodam agendadas em contêineres descartáveis, com CPU limitada, e uma falha vira aviso no WhatsApp. Os backups são diários, com cópia criptografada fora do servidor e um comando que restaura o último dump num banco de teste.",
      "The slow checks run on a schedule in disposable containers with a CPU limit, and a failure becomes a WhatsApp alert. Backups run daily, with an encrypted copy off the server and a command that restores the latest dump into a test database.",
    ),
  ],
  contributions: [
    tx("Migração dos produtos para o servidor dedicado e o Coolify", "Moving the products to the dedicated server and Coolify"),
    tx("Deploy a cada push, com o build como único portão", "A deploy on every push, with the build as the only gate"),
    tx(
      "Checagens agendadas em contêineres descartáveis e alertas no WhatsApp",
      "Scheduled checks in disposable containers and WhatsApp alerts",
    ),
    tx("Backups diários com cópia fora do servidor e teste de restauração", "Daily backups with an off-site copy and a restore test"),
    tx("Instalação e operação do OpenBot, com os 35 agentes", "Installing and running OpenBot and its 35 agents"),
    tx(
      "Segurança do servidor: HTTPS automático, limites por IP e SSH só por chave",
      "Server security: automatic HTTPS, per-IP limits and key-only SSH",
    ),
  ],
  features: [
    {
      title: tx("Atendimento nos sites", "Customer service on the websites"),
      description: tx(
        "Quatro agentes respondem no chat dos sites da CasePay, do LotoHub, da Grapnel e do Assistente das Loterias. Outros quatro trabalham por trás: um audita as respostas, um lê imagens, um tira insights e um faz o plantão com o dono.",
        "Four agents answer in the chat on the CasePay, LotoHub, Grapnel and Assistente das Loterias websites. Four more work behind them: one audits the answers, one reads images, one draws insights and one handles on-call with the owner.",
      ),
    },
    {
      title: tx("Estúdio do LotoHub", "LotoHub studio"),
      description: tx(
        "Oito agentes fazem roteiro, assets, vídeo, controle de qualidade, stories e textos, e auditam as premiações. Outros sete revisam redes e anúncios na Meta e no YouTube.",
        "Eight agents handle scripts, assets, video, quality control, stories and copy, and audit prize results. Seven more review social media and ads on Meta and YouTube.",
      ),
    },
    {
      title: tx("Vigia e operação", "Watcher and operations"),
      description: tx(
        "O Vigia acompanha os concursos especiais da CAIXA. Na operação, um orquestrador central recebe os pedidos e divide o trabalho com a triagem de erros, a revisão de modelos, a defesa de MED no PIX e a tesouraria.",
        "The watcher follows CAIXA's special draws. In operations, a central orchestrator takes the requests and shares the work with error triage, model review, PIX MED defense and treasury.",
      ),
    },
    {
      title: tx("Deploy a cada push", "A deploy on every push"),
      description: tx(
        "2.403 deploys concluídos desde 31 de outubro de 2026. Um build que falha não derruba nada: a versão anterior segue no ar.",
        "2,403 deploys completed since 31 October 2026. A failed build takes nothing down: the previous version stays up.",
      ),
    },
    {
      title: tx("Checagens e alertas", "Checks and alerts"),
      description: tx(
        "Todo dia, o race detector, o govulncheck e a suíte inteira do LotoHub; toda semana, os testes e2e da Grapnel. O GlitchTip vigia 11 projetos com 30 monitores de disponibilidade, e os avisos chegam pelo WhatsApp.",
        "Every day, the race detector, govulncheck and LotoHub's full suite; every week, Grapnel's end-to-end tests. GlitchTip watches 11 projects with 30 uptime monitors, and alerts arrive on WhatsApp.",
      ),
    },
    {
      title: tx("Backups testados", "Tested backups"),
      description: tx(
        "Dumps diários das três stacks Supabase (banco, papéis, arquivos e configuração), guardados por 7 dias, com cópia criptografada no Cloudflare R2.",
        "Daily dumps of the three Supabase stacks (database, roles, files and configuration), kept for 7 days, with an encrypted copy on Cloudflare R2.",
      ),
    },
  ],
  engineering: [
    {
      title: tx("O build é o portão", "The build is the gate"),
      description: tx(
        "Não há pipeline separado: o que precisa barrar um deploy fica no Dockerfile ou no script de build, e o que é lento, como o race detector e os testes e2e, roda agendado para não atrasar o deploy.",
        "There is no separate pipeline: whatever must block a deploy lives in the Dockerfile or the build script, and the slow parts, such as the race detector and end-to-end tests, run on a schedule so they don't hold up the deploy.",
      ),
    },
    {
      title: tx("Builds com orçamento", "Builds on a budget"),
      description: tx(
        "Cada build tem limite de CPU e memória, para que um deploy não derrube os produtos que estão no ar.",
        "Every build has a CPU and memory limit, so a deploy can't take down the products that are running.",
      ),
    },
    {
      title: tx("Um backup que se prova", "A backup that proves itself"),
      description: tx(
        "Um comando restaura o último dump num banco de teste e compara a contagem de linhas. O monitor só recebe o sinal quando todos os backups do dia deram certo.",
        "A command restores the latest dump into a test database and compares row counts. The monitor only gets its signal when every backup of the day succeeded.",
      ),
    },
    {
      title: tx("Bots sem memória de clientes", "Bots with no memory of customers"),
      description: tx(
        "A revisão de memória e o aprendizado de skills do OpenBot ficam desligados em todo o servidor, então uma conversa não leva dados de um cliente para a próxima.",
        "OpenBot's memory review and skill learning are off across the server, so one conversation carries no customer data into the next.",
      ),
    },
  ],
  highlights: [
    { value: "35", label: tx("agentes de IA no OpenBot", "AI agents on OpenBot") },
    { value: tx("2.403", "2,403"), label: tx("deploys desde 31/10/2026", "deploys since 31 Oct 2026") },
    { value: "94", label: tx("contêineres no ar", "containers running") },
    { value: "104", label: tx("tarefas agendadas no Coolify", "scheduled tasks on Coolify") },
  ],
  media: {
    desktop: {
      src: "/projects/openbot/desktop.webp",
      width: 2000,
      height: 1155,
      alt: tx(
        "O OpenBot com o orquestrador e os agentes em grupos: comando e engenharia, suporte e atendimento, LotoHub e CAIXA",
        "OpenBot with the orchestrator and the agents in groups: command and engineering, support, and LotoHub and CAIXA",
      ),
      narrow: { src: "/projects/openbot/narrow.webp", width: 460, height: 1023 },
    },
  },
}
