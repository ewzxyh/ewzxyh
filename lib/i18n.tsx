"use client"

import { usePathname } from "next/navigation"
import { createContext, use, useEffect, type ReactNode } from "react"
import { useMounted } from "@/hooks/use-mounted"
import { htmlLangs, localeFromPath, locales } from "./site"
import type { Locale, Messages, TranslationKey } from "./translations"

export type { Locale, TranslationKey }

// Written only when the visitor picks a language in the menu; proxy.ts reads it to decide where "/" should open.
const LOCALE_COOKIE = "locale-choice"
const DAY_MS = 24 * 60 * 60 * 1000

type CookieStoreLike = {
  set: (options: {
    name: string
    value: string
    expires: number
    path: string
    sameSite: "lax"
  }) => Promise<void>
}

function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)
  if (parts.length === 2) return parts.pop()?.split(";").shift()
  return undefined
}

function setCookie(name: string, value: string, days: number) {
  if (typeof document === "undefined") return
  const expiresAt = Date.now() + days * DAY_MS
  const cookieStore = (window as Window & { cookieStore?: CookieStoreLike }).cookieStore

  if (cookieStore) {
    void cookieStore.set({ name, value, expires: expiresAt, path: "/", sameSite: "lax" })
    return
  }

  const expires = new Date(expiresAt).toUTCString()
  // biome-ignore lint/suspicious/noDocumentCookie: fallback for browsers without Cookie Store API.
  document.cookie = `${name}=${value}; expires=${expires}; path=/; SameSite=Lax`
}

// Called by the language links: every language is its own server-rendered page, so switching is a normal navigation
// and the choice only has to be remembered for the next visit to "/".
export function rememberLocale(locale: Locale) {
  setCookie(LOCALE_COOKIE, locale, 365)
}

function storedLocale(): Locale | null {
  const value = getCookie(LOCALE_COOKIE)
  return locales.find((locale) => locale === value) ?? null
}

interface I18nContextType {
  locale: Locale
  t: (key: TranslationKey) => string
}

const I18nContext = createContext<I18nContextType | null>(null)

// `locale` and `messages` are the language the server rendered the page in (each root layout knows its own), so only
// that one dictionary reaches the browser. `restore` is for the page that has no language of its own, the global 404:
// it carries its few sentences in every language and opens in the language of the address (/ja/whatever) or, failing
// that, the one the visitor picked before.
export function I18nProvider({
  locale: pageLocale,
  messages,
  restore,
  children,
}: {
  locale: Locale
  messages: Messages
  restore?: Record<Locale, Partial<Messages>>
  children: ReactNode
}) {
  // Only once mounted, so the server HTML matches the first client render.
  const mounted = useMounted()
  const pathname = usePathname()
  let locale = pageLocale
  if (restore && mounted) {
    const fromAddress = localeFromPath(pathname)
    locale = fromAddress === "pt-BR" ? (storedLocale() ?? pageLocale) : fromAddress
  }
  const restored = restore?.[locale]

  useEffect(() => {
    document.documentElement.lang = htmlLangs[locale]
  }, [locale])

  function t(key: TranslationKey): string {
    return restored?.[key] ?? messages[key] ?? key
  }

  return <I18nContext.Provider value={{ locale, t }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = use(I18nContext)
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider")
  }
  return context
}
