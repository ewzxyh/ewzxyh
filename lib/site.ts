// Who the site is and where it lives. Metadata, JSON-LD, sitemap, robots, llms.txt and the markdown twins all read
// from here, so a name, URL or handle is only ever written once.

// The production host. `www.ewzxyh.com` answers with a 301 to this apex, so the apex is the canonical one.
export const siteUrl = "https://ewzxyh.com"
// Name + the two roles people search for. The third (Forward Deployed Engineer) is in the description and on the page.
export const siteTitle = "Enzo Yoshida | AI Engineer e Product Engineer"
export const siteTitleEn = "Enzo Yoshida | AI Engineer & Product Engineer"
export const siteName = "Enzo Yoshida"
export const personName = "Enzo Hideki Yoshida"
export const brandName = "Ewzxyh Labs"
export const handle = "ewzxyh"

// The three roles, then the proof: the three products he founded.
export const siteDescription =
  "AI Engineer, Product Engineer e Forward Deployed Engineer. Fundei três ecossistemas em produção, CasePay, LotoHub e Grapnel, e cuido do produto e da engenharia."
export const siteDescriptionEn =
  "AI Engineer, Product Engineer and Forward Deployed Engineer. I founded three production ecosystems, CasePay, LotoHub and Grapnel, and own their product and engineering."

// Bump when the content of the page really changes: it feeds sitemap lastmod, JSON-LD dateModified and llms.txt.
export const siteLastModified = "2026-12-10"

export const contactEmail = "yoshidaenzo@hotmail.com"
export const whatsappNumber = "5562984268492"

export const twitterHandle = `@${handle}`

export const socialProfiles = {
  x: `https://x.com/${handle}`,
  linkedin: `https://www.linkedin.com/in/${handle}`,
  instagram: `https://www.instagram.com/${handle}`,
  github: `https://github.com/${handle}`,
} as const

// ---------- languages ----------
//
// Each language has its own URL: Portuguese at the root, the others under a prefix (/en, /es, /zh, /ja). Search engines
// index a page per URL and ask for one language per URL, so the versions are linked with hreflang instead of swapping
// text on a single address.

export const locales = ["pt-BR", "en-US", "es", "zh-CN", "ja"] as const
export type SiteLocale = (typeof locales)[number]

// The two languages the content is written in by hand. The markdown twins and llms.txt are published in these; the
// other languages are translations of the English text (lib/content-i18n.ts).
export type DocLocale = "pt-BR" | "en-US"

export const localePaths: Record<SiteLocale, string> = { "pt-BR": "/", "en-US": "/en", es: "/es", "zh-CN": "/zh", ja: "/ja" }

// Value for <html lang>, hreflang and Content-Language (English and Spanish are not written for one country).
export const htmlLangs: Record<SiteLocale, string> = { "pt-BR": "pt-BR", "en-US": "en", es: "es", "zh-CN": "zh-Hans", ja: "ja" }

// Each language named in itself, for the language menu.
export const localeNames: Record<SiteLocale, string> = {
  "pt-BR": "Português",
  "en-US": "English",
  es: "Español",
  "zh-CN": "中文",
  ja: "日本語",
}

export function pageUrl(locale: SiteLocale) {
  return `${siteUrl}${localePaths[locale]}`
}

// One page per project and language: /projetos/grapnel, /en/projects/grapnel, /ja/projects/grapnel.
export function projectPath(locale: SiteLocale, slug: string) {
  return locale === "pt-BR" ? `/projetos/${slug}` : `${localePaths[locale]}/projects/${slug}`
}

const projectPathPattern = /^\/(?:projetos|(?:en|es|zh|ja)\/projects)\/([a-z0-9-]+)\/?$/

// The same page in another language: what the language menu, hreflang and proxy.ts use. Pages without a
// counterpart (the 404) return null and keep their address.
export function pathInLocale(pathname: string, locale: SiteLocale): string | null {
  if (isHomePath(pathname)) return localePaths[locale]
  const project = pathname.match(projectPathPattern)
  return project ? projectPath(locale, project[1]) : null
}

export function isHomePath(pathname: string) {
  return Object.values(localePaths).includes(pathname)
}

export function localeFromPath(pathname: string): SiteLocale {
  return locales.find((locale) => locale !== "pt-BR" && (pathname === localePaths[locale] || pathname.startsWith(`${localePaths[locale]}/`))) ?? "pt-BR"
}

const pageTitles: Record<SiteLocale, string> = {
  "pt-BR": siteTitle,
  "en-US": siteTitleEn,
  es: "Enzo Yoshida | AI Engineer y Product Engineer",
  "zh-CN": "Enzo Yoshida | AI 工程师与产品工程师",
  ja: "Enzo Yoshida | AIエンジニア・プロダクトエンジニア",
}

const pageDescriptions: Record<SiteLocale, string> = {
  "pt-BR": siteDescription,
  "en-US": siteDescriptionEn,
  es: "AI Engineer, Product Engineer y Forward Deployed Engineer. Fundé tres ecosistemas en producción, CasePay, LotoHub y Grapnel, y me encargo de su producto e ingeniería.",
  "zh-CN": "AI 工程师、产品工程师、前线部署工程师（FDE）。创办了三个已上线运行的产品生态：CasePay、LotoHub 和 Grapnel，并负责它们的产品与工程。",
  ja: "AIエンジニア、プロダクトエンジニア、Forward Deployed Engineer。CasePay、LotoHub、Grapnelの3つのプロダクトを創業し、プロダクトとエンジニアリングを担っています。",
}

export function pageTitle(locale: SiteLocale) {
  return pageTitles[locale]
}

export function pageDescription(locale: SiteLocale) {
  return pageDescriptions[locale]
}

// Every language version of a page, plus the one search engines should pick when nothing matches the visitor.
// Defaults to the home page; project pages pass their own path builder.
export function alternateLanguages(pathFor: (locale: SiteLocale) => string = (locale) => localePaths[locale]): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [htmlLangs[locale], pathFor(locale)])),
    "x-default": pathFor("en-US"),
  }
}

// Where the contact buttons lead. Enzo answers in Portuguese and English, so every language other than Portuguese
// opens the conversation in English.
export function contactLinks(locale: SiteLocale) {
  const pt = locale === "pt-BR"
  const message = pt
    ? "Olá, Enzo. Vim pelo seu portfólio e quero conversar."
    : "Hello, Enzo. I came from your portfolio and would like to talk."
  const subject = (portuguese: string, english: string) => `mailto:${contactEmail}?subject=${encodeURIComponent(pt ? portuguese : english)}`
  return {
    linkedin: pt ? socialProfiles.linkedin : `${socialProfiles.linkedin}?locale=en_US`,
    whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
    email: `mailto:${contactEmail}`,
    projectMail: subject("Projeto de produto web", "Web product project"),
    hiringMail: subject("Vaga de engenharia", "Engineering role"),
  }
}
