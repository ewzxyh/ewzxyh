import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { countryOf } from "./lib/geo-ip"
import { locales, pathInLocale, type SiteLocale } from "./lib/site"

// Where "/" (and each Portuguese project page) opens. Portuguese lives at "/" and "/projetos/<slug>", the other
// languages under /en, /es, /zh and /ja; all are plain, server-rendered pages that every crawler can fetch. Only people are ever
// sent from one to the other, never crawlers, link-preview fetchers or tools: they always get the page they asked for,
// so what search engines index and what social cards show is predictable.
// (Locale redirects in a proxy are the pattern of https://nextjs.org/docs/app/guides/internationalization.)

const LOCALE_COOKIE = "locale-choice"
const PORTUGUESE_SPEAKING_COUNTRIES = ["BR", "PT"]

// User agents that are not a person looking at a screen.
const AUTOMATED =
  /bot|crawl|spider|slurp|yeti|seznam|archiver|facebookexternalhit|meta-external|whatsapp|telegram|slack|discord|linkedin|twitter|embedly|pinterest|preview|lighthouse|headless|curl|wget|python|axios|undici|node-fetch|okhttp|go-http|chatgpt|oai-|claude|perplexity|anthropic|mistral|cohere|google|yandex|baidu/i

// Visitors from outside Brazil and Portugal get another language. The country comes from the visitor's IP, which Caddy sends as
// X-Real-IP (overwriting any value the client sent); a request without it or with an unknown IP (local development) is
// never treated as foreign.
function isForeign(request: NextRequest) {
  const country = countryOf(request.headers.get("x-real-ip"))
  return Boolean(country) && !PORTUGUESE_SPEAKING_COUNTRIES.includes(country as string)
}

const byLanguage: Record<string, SiteLocale> = { pt: "pt-BR", en: "en-US", es: "es", zh: "zh-CN", ja: "ja" }

// The first language of the browser that the site is written in; English when there is none.
function browserLocale(request: NextRequest): SiteLocale {
  for (const part of (request.headers.get("accept-language") ?? "").split(",")) {
    const match = byLanguage[part.trim().slice(0, 2).toLowerCase()]
    if (match) return match
  }
  return "en-US"
}

export function proxy(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") ?? ""
  if (!userAgent || AUTOMATED.test(userAgent)) return NextResponse.next()

  // A language picked in the menu always wins; without one, visitors in Brazil and Portugal stay in Portuguese and
  // everyone else gets the language of their browser.
  const choice = request.cookies.get(LOCALE_COOKIE)?.value
  const locale = locales.find((code) => code === choice) ?? (isForeign(request) ? browserLocale(request) : "pt-BR")
  if (locale === "pt-BR") return NextResponse.next()

  const path = pathInLocale(request.nextUrl.pathname, locale)
  if (!path) return NextResponse.next()

  const target = request.nextUrl.clone()
  target.pathname = path
  const response = NextResponse.redirect(target, 307)
  response.headers.set("Cache-Control", "private, no-store")
  response.headers.set("Vary", "Cookie, Accept-Language")
  return response
}

export const config = {
  matcher: ["/", "/projetos/:slug"],
}
