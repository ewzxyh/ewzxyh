import { Contact } from "@/components/home/contact"
import { Experience } from "@/components/home/experience"
import { Hero } from "@/components/home/hero"
import { HomeShell } from "@/components/home/home-shell"
import { MoreWork } from "@/components/home/more-work"
import { Roles } from "@/components/home/roles"
import { SiteFooter } from "@/components/home/site-footer"
import { SiteHeader } from "@/components/home/site-header"
import { Work } from "@/components/home/work"
import { BentoGallery } from "@/components/portfolio/bento-gallery"
import { HashScroll } from "@/components/portfolio/hash-scroll"
import type { SiteLocale } from "@/lib/site"
import { getProfileJsonLd } from "@/lib/structured-data"
import { type TranslationKey, translations } from "@/lib/translations"

// The home page, one per language ("/", "/en", "/es", "/zh", "/ja"). The sections are server components that read
// the messages of the page's own language; the structured data below is written for that language too.
export function Home({ locale }: { locale: SiteLocale }) {
  const t = (key: TranslationKey) => translations[locale][key]
  return (
    <>
      <script type="application/ld+json">{JSON.stringify(getProfileJsonLd(locale)).replace(/</g, "\\u003c")}</script>
      <HashScroll />
      <HomeShell>
        <SiteHeader />
        <main id="content" tabIndex={-1} className="focus-visible:outline-none">
          <Hero locale={locale} t={t} />
          <Work locale={locale} t={t} />
          <Roles t={t} />
          <MoreWork locale={locale} t={t} />
          <Experience locale={locale} t={t} />
          {/* The art grid: a pause before the close. */}
          <div className="mt-24 sm:mt-32">
            <BentoGallery />
          </div>
          <Contact locale={locale} t={t} />
        </main>
        <SiteFooter />
      </HomeShell>
    </>
  )
}
