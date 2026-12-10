import Image from "next/image"
import type { SiteLocale } from "@/lib/site"
import { htmlLangs, projectPath } from "@/lib/site"
import type { TranslationKey } from "@/lib/translations"
import { LazyScene } from "./scenes/lazy-scene"
import { Action, column, SectionTitle } from "./ui"

type T = (key: TranslationKey) => string
type EcosystemId = "casepay" | "lotohub" | "grapnel" | "openbot"

// How each panel is painted: the product's own colour, and the text, chip and buttons that read on it.
const tones = {
  green: {
    panel: "bg-[#eef5e9] text-[#0d1e1f]",
    muted: "text-[#0d1e1f]/70",
    chip: "bg-white/70 text-[#0d1e1f]",
    rule: "border-[#0d1e1f]/10",
    primary: "ink",
    secondary: "soft",
  },
  blue: {
    panel: "bg-[linear-gradient(160deg,#1022ff,#0011e7)] text-white",
    muted: "text-white/80",
    chip: "bg-white/12 text-white",
    rule: "border-white/15",
    primary: "light",
    secondary: "glass",
  },
  ink: {
    panel: "bg-stone-950 text-white",
    muted: "text-white/70",
    chip: "bg-white/10 text-white",
    rule: "border-white/12",
    primary: "light",
    secondary: "glass",
  },
  // OpenBot's lilac and the near-black of its logo's eyes (openbot.run).
  lilac: {
    panel: "bg-[#d6adf2] text-[#040007]",
    muted: "text-[#040007]/70",
    chip: "bg-white/60 text-[#040007]",
    rule: "border-[#040007]/12",
    primary: "ink",
    secondary: "soft",
  },
} as const

// The three ecosystems, then the server and agents that run them. The numbers were counted in each repository (tests,
// migrations, commits, scheduled jobs), are printed on the product (tools, operations, languages) or were read on the
// server on 10 Dec 2026 (agents, deploys, containers); the labels are in lib/translations.ts.
const ecosystems: {
  id: EcosystemId
  name: string
  // The live product; the operations panel has none.
  url?: string
  tone: keyof typeof tones
  numbers: [number, number, number]
  // A second product of the same ecosystem with its own case study.
  also?: { slug: string; label: TranslationKey }
  flip?: boolean
}[] = [
  {
    id: "casepay",
    name: "CasePay",
    url: "https://casepay.com.br",
    tone: "green",
    numbers: [13, 2269, 615],
    also: { slug: "casepay-empresas", label: "work.casepay.business" },
  },
  {
    id: "lotohub",
    name: "LotoHub",
    url: "https://lotohub.com.br",
    tone: "blue",
    numbers: [1624, 751, 42],
    also: { slug: "marketplace-api", label: "work.lotohub.api" },
    flip: true,
  },
  {
    id: "grapnel",
    name: "Grapnel",
    url: "https://grapnel.com.br",
    tone: "ink",
    numbers: [19, 120, 31],
    also: { slug: "grapnel-agentes", label: "work.grapnel.agents" },
  },
  {
    id: "openbot",
    name: "OpenBot",
    tone: "lilac",
    numbers: [35, 2403, 94],
    flip: true,
  },
]

// The background of the block that shows a product on its project page: the colour of its ecosystem's panel here.
export function panelOf(slug: string) {
  const item = ecosystems.find((ecosystem) => slug.startsWith(ecosystem.id) || ecosystem.also?.slug === slug)
  return item ? tones[item.tone].panel : "bg-stone-100"
}

function Logo({ id, name }: { id: EcosystemId; name: string }) {
  // OpenBot's own mark (openbot.run); the panel is named for the operation, since OpenBot is Nightly Labs' product.
  // The mark's square is the panel's colour, so a faint ring keeps its shape.
  if (id === "openbot")
    return (
      <span className="flex items-center gap-2.5">
        <Image src="/brand/openbot.svg" alt="" width={240} height={240} className="size-9 rounded-[21%] ring-1 ring-[#040007]/15" />
        <span className="text-2xl font-semibold tracking-[-0.03em]">{name}</span>
      </span>
    )
  if (id === "casepay") return <Image src="/brand/casepay.svg" alt="CasePay" width={243} height={48} className="h-8 w-auto sm:h-9" />
  if (id === "lotohub") return <Image src="/brand/lotohub.svg" alt="LotoHub" width={318} height={48} className="h-7 w-auto brightness-0 invert sm:h-8" />
  return (
    <span className="flex items-center gap-2.5">
      <Image src="/brand/grapnel-mark.svg" alt="" width={24} height={32} className="h-8 w-auto" />
      <span className="text-2xl font-semibold tracking-[-0.03em]">Grapnel</span>
    </span>
  )
}

// The work: one panel per ecosystem. Each says what the product is in one line, gives three numbers and leads to the
// case study and the live product, beside the product working. The details are on the case-study pages.
export function Work({ locale, t }: { locale: SiteLocale; t: T }) {
  const number = new Intl.NumberFormat(htmlLangs[locale])

  return (
    <section id="projects" aria-labelledby="work-title" className="pt-24 sm:pt-32">
      <div className={column}>
        <SectionTitle id="work-title" title={t("work.title")} />
      </div>

      <div className="mt-12 flex flex-col gap-3 px-3 sm:mt-16 sm:gap-5 sm:px-5">
        {ecosystems.map((item) => {
          const tone = tones[item.tone]
          const key = (suffix: string) => t(`work.${item.id}.${suffix}` as TranslationKey)
          return (
            <article key={item.id} aria-labelledby={`${item.id}-title`} className={`overflow-hidden rounded-[32px] ${tone.panel}`}>
              <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                  <h3 id={`${item.id}-title`} className="flex">
                    <Logo id={item.id} name={item.id === "openbot" ? t("work.openbot.name") : item.name} />
                  </h3>
                  <span className={`inline-flex h-8 items-center rounded-full px-3.5 text-sm font-medium ${tone.chip}`}>{key("role")}</span>
                </div>

                <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-center lg:gap-12">
                  <div className={`lg:col-span-7 ${item.flip ? "lg:order-last" : ""}`}>
                    <p className="max-w-[24ch] text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-4xl">{key("line")}</p>
                    <dl className={`mt-9 grid grid-cols-3 gap-4 border-t pt-7 ${tone.rule}`}>
                      {item.numbers.map((value, index) => (
                        <div key={value} className="flex flex-col-reverse justify-end gap-1.5">
                          <dt className={`text-sm leading-snug ${tone.muted}`}>{key(`n${index + 1}`)}</dt>
                          <dd className="text-3xl font-semibold leading-none tracking-[-0.04em] tabular-nums sm:text-4xl">{number.format(value)}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-9 flex flex-wrap items-center gap-3">
                      <Action href={projectPath(locale, item.id)} size="md" variant={tone.primary}>
                        {t("work.caseStudy")}
                      </Action>
                      {item.also ? (
                        <Action href={projectPath(locale, item.also.slug)} size="md" variant={tone.secondary}>
                          {t(item.also.label)}
                        </Action>
                      ) : null}
                      {item.url ? (
                        <Action href={item.url} size="md" variant={tone.secondary} external newTab={t("projects.newTab")}>
                          {t("work.live")}
                        </Action>
                      ) : null}
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <LazyScene name={item.id} label={`${item.name}: ${t("work.scene")}`} />
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <p className={`${column} mt-5 text-sm text-stone-500`}>{t("work.counted")}</p>
    </section>
  )
}
