import { JetBrains_Mono, Onest } from "next/font/google"
import Script from "next/script"
import type { ReactNode } from "react"
import { motionBootScript } from "@/lib/motion"
import { htmlLangs, locales, type SiteLocale } from "@/lib/site"
import { type Messages, translations } from "@/lib/translations"
import { Providers } from "./providers"
import "./globals.css"

// Text face of the whole site (the display face lives in lib/fonts.ts). One variable file with every weight.
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

// Text face of the home page, the same as the product sites (CasePay, LotoHub, Case). Chinese and Japanese fall back to
// the system faces, picked by <html lang>.
const onest = Onest({
  subsets: ["latin", "latin-ext"],
  variable: "--font-onest",
})

// The document shell shared by every root layout: one per language ("/" and "/en") and the global 404. The server
// knows the language of each, so <html lang> is already right in the static HTML and only that language's messages go
// to the browser. `restoreChoice` is for the page that has no language of its own (the global 404): it also carries
// its own sentences in every language and opens in the language of the address or of an earlier choice.
const notFoundKeys = (key: string) => /^(notFound|nav|motion|skip)\./.test(key)
const notFoundMessages = Object.fromEntries(
  locales.map((locale) => [locale, Object.fromEntries(Object.entries(translations[locale]).filter(([key]) => notFoundKeys(key)))]),
) as Record<SiteLocale, Partial<Messages>>

export function RootDocument({
  locale,
  restoreChoice = false,
  children,
}: {
  locale: SiteLocale
  restoreChoice?: boolean
  children: ReactNode
}) {
  return (
    <html lang={htmlLangs[locale]} className={`${jetbrainsMono.variable} ${onest.variable}`} suppressHydrationWarning>
      {/* overflow-x: clip (not hidden) keeps the body from becoming a scroll container, so position: sticky works. */}
      <body className="font-sans antialiased overflow-x-clip">
        {/* A visitor who paused the animations on an earlier visit gets a still page from the first paint. */}
        <Script id="motion-preference" strategy="beforeInteractive">
          {motionBootScript}
        </Script>
        <Providers locale={locale} messages={translations[locale]} restore={restoreChoice ? notFoundMessages : undefined}>
          {children}
        </Providers>
        {/* Visits go to the self-hosted OpenAnalytics (site "ewzxyh"); the oa_pk_ key is public by design. */}
        {process.env.NODE_ENV === "production" && (
          <Script
            id="open-analytics"
            src="https://c.analytics.ewzxyh.com/oa.js"
            data-collector="https://c.analytics.ewzxyh.com"
            data-key="oa_pk_Z7hYakOdR_-a99JCzd5RBrBxV6BS1XbX"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  )
}
