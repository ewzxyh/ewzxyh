import { capturedMedia, tx } from "./helpers"
import type { CaseStudy } from "./types"

export const caseAgencia: CaseStudy = {
  slug: "case-agencia",
  summary: tx(
    "Site da Case Agência Digital, de Fortaleza: uma página que mostra os produtos, os clientes e os serviços da agência e leva o visitante ao WhatsApp do CEO.",
    "The website of Case Agência Digital, in Fortaleza: one page that shows the agency's products, clients and services and takes visitors to the CEO's WhatsApp.",
  ),
  seoDescription: tx(
    "Estudo de caso do site da Case Agência Digital: landing page em Next.js com produtos, clientes, mapa de lotéricas e contato direto pelo WhatsApp.",
    "Case study of the Case Agência Digital website: a Next.js landing page with products, clients, a map of lottery retailers and contact through WhatsApp.",
  ),
  role: tx("Engenheiro de produto líder na Case", "Lead product engineer at Case"),
  client: "Case Agência Digital",
  period: tx("dez 2026", "Dec 2026"),
  status: tx("No ar", "Live"),
  platform: "Landing page",
  links: [{ label: "caseagenciadigital.com.br", url: "https://caseagenciadigital.com.br" }],
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Lenis"],
  challenge: [
    tx(
      "A Case é uma agência digital de Fortaleza que faz sites, sistemas e marketing e criou produtos próprios, como LotoHub, CasePay e ChatCase. O site precisava mostrar tudo isso em uma página, com trabalho real, e terminar em uma conversa.",
      "Case is a digital agency in Fortaleza that builds websites and systems, runs marketing and created its own products, such as LotoHub, CasePay and ChatCase. The website had to show all of that on one page, with real work, and end in a conversation.",
    ),
    tx(
      "Há muito para mostrar: capturas de sites e apps, campanhas, logos de lotéricas e demonstrações animadas dos produtos. A página precisava carregar tudo isso sem ficar pesada no celular.",
      "There is a lot to show: captures of websites and apps, campaigns, retailer logos and animated product demos. The page had to carry all of it without getting heavy on a phone.",
    ),
  ],
  solution: [
    tx(
      "Uma landing page em Next.js, pré-renderizada, que abre com a frase \"Seu negócio é o próximo Case\" e uma esteira de capturas, campanhas e posts que o visitante pode arrastar. Depois vêm os produtos e clientes em cartões, a seção da Loteria Aldeota, o mapa das lotéricas, os serviços e a consultoria com o CEO.",
      "A prerendered Next.js landing page that opens with the line \"Seu negócio é o próximo Case\" (your business is the next Case) and a reel of captures, campaigns and posts that visitors can drag. Then come the products and clients as cards, the Loteria Aldeota section, the map of lottery retailers, the services and the consulting session with the CEO.",
    ),
    tx(
      "Não há formulário: os botões de contato abrem o WhatsApp do CEO com a mensagem já escrita, e o rodapé traz Instagram, e-mail e endereço. O conteúdo fica em arquivos TypeScript, sem CMS, e as animações só rodam na seção que está na tela.",
      "There is no form: the contact buttons open the CEO's WhatsApp with the message already written, and the footer has Instagram, e-mail and the address. Content lives in TypeScript files, with no CMS, and animations only run in the section on screen.",
    ),
  ],
  contributions: [
    tx("Desenvolvimento da landing page em Next.js, React e Tailwind CSS", "Building the landing page in Next.js, React and Tailwind CSS"),
    tx("Demonstrações animadas de LotoHub, CasePay, ChatCase e CaseZap em React e CSS", "Animated demos of LotoHub, CasePay, ChatCase and CaseZap in React and CSS"),
    tx("Mapa do Brasil em SVG com as lotéricas e esteiras de logos e campanhas", "SVG map of Brazil with the retailers, plus reels of logos and campaigns"),
    tx("Seção da Loteria Aldeota, com números, manchetes de imprensa e o ChatCase", "The Loteria Aldeota section, with figures, press headlines and ChatCase"),
    tx("SEO: metadados, dados estruturados, sitemap e imagem de compartilhamento em código", "SEO: metadata, structured data, sitemap and a share image drawn in code"),
    tx("Desempenho: imagens, animações no compositor e cenas carregadas sob demanda", "Performance: images, compositor animations and scenes loaded on demand"),
  ],
  features: [
    {
      title: tx("Esteira de trabalhos", "Work reel"),
      description: tx(
        "Capturas de sites e apps, campanhas e posts em uma faixa que se move devagar e pode ser arrastada.",
        "Captures of websites and apps, campaigns and posts in a strip that drifts on its own and can be dragged.",
      ),
    },
    {
      title: tx("Feito pela Case", "Made by Case"),
      description: tx(
        "Oito cartões que levam aos sites: LotoHub, CasePay, ChatCase, CaseZap, Case Plataforma, Case+, Sorte Mais Brasil e SGroup Nacional.",
        "Eight cards that lead to the sites: LotoHub, CasePay, ChatCase, CaseZap, Case Plataforma, Case+, Sorte Mais Brasil and SGroup Nacional.",
      ),
    },
    {
      title: tx("O Rei do Bolão é Case", "Loteria Aldeota"),
      description: tx(
        "A Loteria Aldeota com quatro números em forma de bolas de sorteio, seis manchetes de Diário do Nordeste, BNLData e O Povo e o atendimento pelo ChatCase: mais de 5.000 clientes por dia no WhatsApp, em rodízio entre cerca de 30 atendentes.",
        "Loteria Aldeota with four figures drawn as lottery balls, six headlines from Diário do Nordeste, BNLData and O Povo, and its service on ChatCase: more than 5,000 customers a day on WhatsApp, taking turns between about 30 attendants.",
      ),
    },
    {
      title: tx("Mapa das lotéricas", "Retailer map"),
      description: tx(
        "A seção \"+80 lotéricas, 22 estados\": mapa do Brasil com pontos nas cidades das lotéricas, três faixas de logos e dez campanhas criadas pela Case.",
        "The \"+80 lotéricas, 22 estados\" section (80+ retailers, 22 states): a map of Brazil with pins on the retailers' cities, three strips of logos and ten campaigns made by Case.",
      ),
    },
    {
      title: tx("Do post ao sistema", "From post to system"),
      description: tx(
        "Os serviços em quatro blocos: social, tráfego com Google Ads e Meta Ads, sites e sistemas, e chatbot. Logo abaixo, a consultoria com o CEO.",
        "Services in four tiles: social, paid traffic on Google Ads and Meta Ads, websites and systems, and chatbot. Right below, the consulting session with the CEO.",
      ),
    },
    {
      title: tx("Contato pelo WhatsApp", "Contact on WhatsApp"),
      description: tx(
        "Os botões abrem o WhatsApp do CEO com a mensagem pronta. O rodapé traz Instagram, e-mail e endereço.",
        "Buttons open the CEO's WhatsApp with a ready-made message. The footer has Instagram, e-mail and the address.",
      ),
    },
  ],
  engineering: [
    {
      title: tx("Uma página estática", "One static page"),
      description: tx(
        "Next.js 16 com App Router e React Compiler. A página é pré-renderizada e o conteúdo vem de arquivos TypeScript: links, mensagens de WhatsApp, estados do mapa e a lista de lotéricas, gerada da exportação de sites da CaseShop.",
        "Next.js 16 with the App Router and React Compiler. The page is prerendered and content comes from TypeScript files: links, WhatsApp messages, the map's states and the retailer list, generated from the CaseShop sites export.",
      ),
    },
    {
      title: tx("Animação só onde se vê", "Motion only where it is seen"),
      description: tx(
        "As esteiras andam no compositor pela Web Animations API, os loops rodam só na seção visível e as cenas dos produtos carregam quando chegam perto da tela. Tudo respeita a preferência por menos movimento.",
        "The reels run on the compositor through the Web Animations API, loops run only in the visible section and product scenes load when they get near the viewport. Everything honors the reduced-motion preference.",
      ),
    },
    {
      title: tx("Imagens e cache", "Images and caching"),
      description: tx(
        "next/image serve AVIF e WebP com poucas larguras candidatas, as imagens fora da primeira tela carregam sob demanda e as pastas de imagens têm cache de um ano.",
        "next/image serves AVIF and WebP with few candidate widths, images below the first screen load lazily and the image folders are cached for a year.",
      ),
    },
    {
      title: tx("SEO em código", "SEO in code"),
      description: tx(
        "Título, descrição e URL canônica, dados estruturados de WebSite e ProfessionalService com endereço e telefone, robots e sitemap, e uma imagem de compartilhamento de 1200 × 630 desenhada com next/og.",
        "Title, description and canonical URL, WebSite and ProfessionalService structured data with address and phone, robots and sitemap, and a 1200 × 630 share image drawn with next/og.",
      ),
    },
    {
      title: tx("O ponto da marca", "The brand's full stop"),
      description: tx(
        "O ponto laranja da Case percorre a página de título em título e cresce até virar o cartão final. O trajeto é calculado por uma função à parte, com teste.",
        "Case's orange full stop travels down the page from headline to headline and grows into the closing card. The path is computed by a separate function, with a test.",
      ),
    },
  ],
  highlights: [
    { value: "8", label: tx("produtos e clientes em cartões", "products and clients shown as cards") },
    { value: "4", label: tx("demonstrações de produto animadas em React e CSS", "product demos animated in React and CSS") },
    { value: "+80", label: tx("lotéricas em 22 estados, como a página informa", "lottery retailers in 22 states, as the page states") },
  ],
  media: capturedMedia("case-agencia", "Case Agência Digital", 9150),
}
