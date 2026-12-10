import Image from "next/image"
import type { CSSProperties } from "react"
import { getCaseStudy } from "@/lib/case-studies"
import { translate } from "@/lib/content-i18n"
import type { SiteLocale } from "@/lib/site"
import type { TranslationKey } from "@/lib/translations"
import { Reel } from "./reel"
import { Action, column, Mark } from "./ui"

// The three roles are job titles: they read the same in every language.
export const ROLES = ["AI Engineer", "Product Engineer", "Forward Deployed Engineer"]

// The desktop capture of each product page of the three ecosystems.
const REEL = ["casepay", "lotohub", "grapnel", "marketplace-api", "grapnel-agentes"]

// Who, what and the proof in one screen: the claim, the three products named, where to go next, and their real
// screens turning below.
export function Hero({ locale, t }: { locale: SiteLocale; t: (key: TranslationKey) => string }) {
  const shots = REEL.flatMap((slug) => {
    const shot = getCaseStudy(slug)?.media.desktop
    return shot ? [{ alt: translate(shot.alt, locale), src: shot.src }] : []
  })
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-x-clip">
      <div className={`${column} pt-32 sm:pt-40 lg:pt-44`}>
        <p className="rise flex flex-wrap items-center gap-x-3 gap-y-2 text-base font-medium text-stone-600">
          <Image
            src="/hero/enzo-yoshida-portrait.webp"
            alt={t("hero.imageAlt")}
            width={88}
            height={88}
            priority
            className="size-11 rounded-full object-cover object-top shadow-chip"
          />
          <span>{ROLES.join(" · ")}</span>
        </p>
        <h1
          id="hero-title"
          className="rise mt-6 max-w-[15ch] text-balance text-[clamp(2.75rem,12.5vw,4.25rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-stone-950 sm:text-7xl lg:text-8xl"
          style={{ "--d": "60ms" } as CSSProperties}
        >
          {t("hero.title.a")} <span className="text-stone-400">{t("hero.title.b")}</span>
          <Mark />
        </h1>
        <div className="rise mt-7 flex flex-col gap-6 sm:mt-9 lg:flex-row lg:items-start lg:gap-12" style={{ "--d": "120ms" } as CSSProperties}>
          <p className="max-w-md text-pretty text-lg leading-7 text-stone-600 sm:text-xl sm:leading-8">{t("hero.sub")}</p>
          <div className="flex flex-wrap gap-3">
            <Action href="#projects">{t("hero.cta")}</Action>
            <Action href="#contact" variant="soft">
              {t("nav.cta")}
            </Action>
          </div>
        </div>
      </div>

      <div className="rise @container mx-auto mt-10 max-w-[110rem] sm:mt-12" style={{ "--d": "200ms" } as CSSProperties}>
        <Reel label={t("hero.reel")} shots={shots} />
      </div>
    </section>
  )
}
