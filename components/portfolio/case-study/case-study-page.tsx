"use client"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image, { getImageProps } from "next/image"
import Link from "next/link"
import { type CSSProperties, type ReactNode, useEffect, useRef } from "react"
import { Action, column, Mark } from "@/components/home/ui"
import { useLoading } from "@/components/portfolio/loading-context"
import { ArrowRightIcon } from "@/components/ui/icons"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import type { CaseStudy, Shot } from "@/lib/case-studies/types"
import { useI18n } from "@/lib/i18n"
import { localize, type Project, projectHost, type Text } from "@/lib/profile"
import { localePaths, projectPath } from "@/lib/site"
import { BrowserFrame, PhoneFrame } from "./frames"
import { ScrollThrough } from "./scroll-through"

gsap.registerPlugin(ScrollTrigger)

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2"
const heading = "text-balance text-3xl font-semibold leading-none tracking-[-0.035em] text-stone-950 sm:text-5xl"
const prose = "text-pretty text-lg leading-8 text-stone-600"
const textLink = `inline-flex min-h-11 items-center rounded-lg font-medium text-stone-950 underline decoration-stone-300 underline-offset-4 transition-colors duration-150 hover:decoration-stone-950 ${focusRing}`

// One part of the story: its title on the left, where it stays in view on wide screens, and the content beside it.
function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={`${column} grid gap-8 pt-20 sm:pt-28 lg:grid-cols-12 lg:gap-12`}>
      <h2 className={`${heading} lg:sticky lg:top-32 lg:col-span-4 lg:self-start`}>
        {title}
        <Mark />
      </h2>
      <div className="lg:col-span-8">{children}</div>
    </section>
  )
}

// The desktop capture at the top of the page; on phones its `narrow` crop instead, when it has one (Next's art direction).
function Showcase({ shot, alt }: { shot: Shot; alt: string }) {
  const common = { alt, loading: "eager", fetchPriority: "high" } as const
  const sizes = "(min-width: 1280px) 1010px, (min-width: 768px) 82vw, 88vw"
  if (!shot.narrow) return <Image {...common} src={shot.src} width={shot.width} height={shot.height} sizes={sizes} className="block h-auto w-full" />
  const { srcSet: narrow } = getImageProps({ ...common, ...shot.narrow, sizes: "88vw" }).props
  const { props } = getImageProps({ ...common, src: shot.src, width: shot.width, height: shot.height, sizes })
  return (
    <picture>
      <source media="(max-width: 639px)" srcSet={narrow} sizes="88vw" width={shot.narrow.width} height={shot.narrow.height} />
      <img {...props} alt={alt} className="block h-auto w-full" />
    </picture>
  )
}

function ProjectLink({ project, label, end }: { project: Project; label: string; end?: boolean }) {
  const { locale } = useI18n()
  return (
    <Link
      href={projectPath(locale, project.id)}
      prefetch={true}
      data-reveal=""
      className={`flex min-h-44 flex-col justify-between gap-8 rounded-4xl bg-stone-100 p-7 transition-[background-color,scale] duration-150 ease-ui [-webkit-tap-highlight-color:transparent] hover:bg-stone-200/70 active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100 sm:p-8 ${
        end ? "sm:items-end sm:text-right" : ""
      } ${focusRing}`}
    >
      <span className={`flex items-center gap-2 text-base font-medium text-stone-500 ${end ? "sm:flex-row-reverse" : ""}`}>
        <ArrowRightIcon strokeWidth={2} className={`size-5 flex-none ${end ? "" : "rotate-180"}`} />
        {label}
      </span>
      <span>
        <span className="block text-2xl font-semibold tracking-[-0.03em] text-stone-950 sm:text-3xl">{localize(project.title, locale)}</span>
        <span className="mt-1.5 block text-base text-stone-600">
          {localize(project.kind, locale)} · {localize(project.context, locale)}
        </span>
      </span>
    </Link>
  )
}

// A project page in the house look of the home page: what it is and the facts, the product on its own colour, the
// numbers, the story, what Enzo did, features, engineering, the whole page scrolling inside a frame, and the way to
// the previous and next projects. The server hands everything over already in the language of the page
// (components/portfolio/case-study/project-route.tsx).
export function CaseStudyPage({
  study,
  project,
  previous,
  next,
  panel,
}: {
  study: CaseStudy
  project: Project
  previous?: Project
  next?: Project
  // The background of the block that shows the product.
  panel: string
}) {
  const { t, locale } = useI18n()
  const { isRevealing } = useLoading()
  const reducedMotion = useReducedMotion()
  const rootRef = useRef<HTMLElement>(null)

  const loc = (text: Text) => localize(text, locale)

  // The opening block rises with the loader (.rise, like the home page). Here: one reveal for everything marked
  // [data-reveal] as it scrolls in, and a slow drift of the phone over the browser capture.
  useEffect(() => {
    const root = rootRef.current
    if (!root || !isRevealing || reducedMotion) return
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", root)
      gsap.set(items, { opacity: 0, y: 28 })
      ScrollTrigger.batch(items, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "power3.out", overwrite: true }),
      })

      // Projects without captures (an internal tool) have no phone to move.
      if (root.querySelector(".case-phone")) {
        gsap.fromTo(
          ".case-phone",
          { yPercent: 12 },
          { yPercent: -6, ease: "none", scrollTrigger: { trigger: ".case-showcase", start: "top bottom", end: "bottom top", scrub: true } },
        )
      }
    }, root)
    return () => ctx.revert()
  }, [isRevealing, reducedMotion])

  const live = study.links[0]
  const address = live ? projectHost(live.url) : undefined
  const newTab = t("projects.newTab")
  const { desktop, mobile, full, extra, phones } = study.media
  // The phone capture of the home screen, then any other phone screens, each with its caption.
  const phoneShots = [
    ...(mobile ? [{ shot: mobile, caption: t("case.mobile") }] : []),
    ...(phones ?? []).map((shot) => ({ shot, caption: loc(shot.caption ?? shot.alt) })),
  ]

  const meta: { label: string; value: string }[] = [
    { label: t("case.role"), value: loc(study.role) },
    { label: t("case.client"), value: loc(study.client) },
    ...(study.period ? [{ label: t("case.period"), value: loc(study.period) }] : []),
    { label: t("case.status"), value: loc(study.status) },
    { label: t("case.platform"), value: loc(study.platform) },
  ]

  return (
    <article ref={rootRef} aria-labelledby="case-title">
      {/* Opening: what it is, for whom, Enzo's part */}
      <section className={`${column} pt-32 sm:pt-40`}>
        <Link
          href={`${localePaths[locale]}#projects`}
          className={`rise -ml-1 inline-flex min-h-11 items-center gap-2 rounded-lg px-1 text-base font-medium text-stone-600 transition-colors duration-150 hover:text-stone-950 ${focusRing}`}
        >
          <ArrowRightIcon strokeWidth={2} className="size-5 flex-none rotate-180" />
          {t("case.back")}
        </Link>
        <p className="rise mt-8 text-base font-medium text-stone-600" style={{ "--d": "40ms" } as CSSProperties}>
          {loc(project.kind)} · {loc(project.context)}
        </p>
        <h1
          id="case-title"
          className="rise mt-4 max-w-[18ch] text-balance break-words text-[clamp(2.75rem,11vw,6rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-stone-950"
          style={{ "--d": "80ms" } as CSSProperties}
        >
          {loc(project.title)}
          <Mark />
        </h1>

        <div className="rise mt-8 grid gap-10 sm:mt-10 lg:grid-cols-12 lg:gap-12" style={{ "--d": "140ms" } as CSSProperties}>
          <div className="lg:col-span-7">
            <p className="text-pretty text-xl leading-8 text-stone-600 sm:text-2xl sm:leading-9">{loc(study.summary)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {live && (
                <Action href={live.url} external newTab={newTab}>
                  {t("case.visit")}
                </Action>
              )}
              <Action href="#contact" variant="soft">
                {t("case.contactCta")}
              </Action>
            </div>
            {/* The first link is the "Visit" button; the others (help centers, sister sites, API docs) go below it. */}
            {study.links.length > 1 && (
              <ul className="mt-5 flex flex-wrap gap-x-6">
                {study.links.slice(1).map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className={textLink}>
                      {loc(link.label)}
                      <span className="sr-only"> ({newTab})</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <dl className="grid grid-cols-2 content-start gap-x-6 gap-y-5 self-start rounded-4xl bg-stone-100 p-7 sm:p-8 lg:col-span-5">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="text-sm text-stone-500">{item.label}</dt>
                <dd className="mt-1 text-pretty text-base font-medium text-stone-950">{item.value}</dd>
              </div>
            ))}
            <div className="col-span-2">
              <dt className="text-sm text-stone-500">{t("case.stack")}</dt>
              <dd className="mt-1 text-pretty text-base leading-7 text-stone-600">{study.stack.join(" · ")}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* The product, on the colour of its panel on the home page */}
      <section className="case-showcase rise mt-12 px-3 sm:mt-16 sm:px-5" style={{ "--d": "200ms" } as CSSProperties}>
        <div className={`rounded-[32px] ${panel}`}>
          <div className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
            {desktop ? (
              <div className="relative md:pr-[6%]">
                <BrowserFrame address={address}>
                  <Showcase shot={desktop} alt={loc(desktop.alt)} />
                </BrowserFrame>
                {mobile && (
                  <div className="case-phone absolute right-0 -bottom-12 hidden w-[21%] max-w-[17rem] md:block">
                    <PhoneFrame>
                      <Image src={mobile.src} alt={loc(mobile.alt)} width={mobile.width} height={mobile.height} sizes="18vw" className="block h-auto w-full" />
                    </PhoneFrame>
                  </div>
                )}
              </div>
            ) : (
              <p className="grid min-h-64 place-items-center text-center text-lg opacity-70">{t("case.internal")}</p>
            )}
          </div>
        </div>
      </section>

      {/* Proof before the story: the numbers printed on the product */}
      {study.highlights && study.highlights.length > 0 && (
        <section aria-label={t("case.highlights")} className={`${column} pt-12 sm:pt-16`}>
          <dl className={`grid gap-3 sm:gap-5 ${study.highlights.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            {study.highlights.map((item) => (
              <div key={loc(item.label)} data-reveal="" className="flex flex-col-reverse justify-end gap-2 rounded-4xl bg-stone-100 p-7 sm:p-8">
                <dt className="text-pretty text-base leading-6 text-stone-600">{loc(item.label)}</dt>
                <dd className="text-balance text-4xl font-semibold leading-none tracking-[-0.04em] tabular-nums text-stone-950 sm:text-5xl">{loc(item.value)}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <Part title={t("case.challenge")}>
        <div className="max-w-[68ch] space-y-5" data-reveal="">
          {study.challenge.map((paragraph) => (
            <p key={loc(paragraph).slice(0, 32)} className={prose}>
              {loc(paragraph)}
            </p>
          ))}
        </div>
      </Part>

      {/* What Enzo did: his own part, before the product it produced */}
      <Part title={t("case.contributions")}>
        <ol className="border-t border-stone-200">
          {study.contributions.map((item, index) => (
            <li key={loc(item)} data-reveal="" className="flex gap-5 border-b border-stone-200 py-5">
              <span className="w-6 flex-none text-lg font-semibold tabular-nums text-stone-500">{index + 1}</span>
              <span className="text-pretty text-lg leading-7 text-stone-950">{loc(item)}</span>
            </li>
          ))}
        </ol>
      </Part>

      <Part title={t("case.solution")}>
        <div className="max-w-[68ch] space-y-5" data-reveal="">
          {study.solution.map((paragraph) => (
            <p key={loc(paragraph).slice(0, 32)} className={prose}>
              {loc(paragraph)}
            </p>
          ))}
        </div>
      </Part>

      <section className={`${column} pt-20 sm:pt-28`}>
        <h2 className={heading}>
          {t("case.features")}
          <Mark />
        </h2>
        <ul className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {study.features.map((feature) => (
            <li key={loc(feature.title)} data-reveal="" className="rounded-4xl bg-stone-100 p-7 sm:p-8">
              <h3 className="text-pretty text-xl font-semibold leading-6 tracking-[-0.02em] text-stone-950">{loc(feature.title)}</h3>
              <p className="mt-2.5 text-pretty text-base leading-6 text-stone-600">{loc(feature.description)}</p>
            </li>
          ))}
        </ul>
      </section>

      <Part title={t("case.engineering")}>
        <div className="border-t border-stone-200">
          {study.engineering.map((item) => (
            <div key={loc(item.title)} data-reveal="" className="grid gap-2 border-b border-stone-200 py-6 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-8">
              <h3 className="text-pretty text-lg font-semibold leading-6 tracking-[-0.02em] text-stone-950">{loc(item.title)}</h3>
              <p className="text-pretty text-base leading-7 text-stone-600">{loc(item.description)}</p>
            </div>
          ))}
        </div>
      </Part>

      {/* The whole page, and more screens */}
      {(full || extra?.length || phoneShots.length > 0) && (
        <section className={`${column} pt-20 sm:pt-28`}>
          {full && (
            <>
              <h2 className={heading}>
                {t("case.fullPage")}
                <Mark />
              </h2>
              <p className={`mt-4 ${prose}`}>{t("case.fullPageHint")}</p>
              <div className="mt-10 sm:mt-14">
                <ScrollThrough src={full.src} width={full.width} height={full.height} alt={loc(full.alt)} address={address} />
              </div>
            </>
          )}

          {(extra?.length || phoneShots.length > 0) && (
            <div className={full ? "mt-20 sm:mt-28" : ""}>
              <h2 className={heading}>
                {t("case.moreScreens")}
                <Mark />
              </h2>
              <div className="mt-10 space-y-12 sm:mt-14 sm:space-y-16">
                {/* Each desktop screen with what it shows beside it */}
                {extra?.map((shot) => (
                  <figure key={shot.src} data-reveal="" className="grid items-start gap-5 lg:grid-cols-12 lg:gap-12">
                    <BrowserFrame address={shot.address ?? address} className="lg:order-2 lg:col-span-8">
                      <Image src={shot.src} alt={loc(shot.alt)} width={shot.width} height={shot.height} sizes="(min-width: 1024px) 700px, 90vw" className="block h-auto w-full" />
                    </BrowserFrame>
                    {shot.caption && <figcaption className={`max-w-[46ch] lg:order-1 lg:col-span-4 lg:pt-10 ${prose}`}>{loc(shot.caption)}</figcaption>}
                  </figure>
                ))}
                {phoneShots.length > 0 && (
                  <div className="flex flex-wrap items-start justify-center gap-10 sm:gap-16">
                    {phoneShots.map(({ shot, caption }) => (
                      <figure key={shot.src} data-reveal="" className="w-full max-w-[16rem]">
                        <PhoneFrame>
                          <Image src={shot.src} alt={loc(shot.alt)} width={shot.width} height={shot.height} sizes="(min-width: 768px) 16rem, 70vw" className="block h-auto w-full" />
                        </PhoneFrame>
                        <figcaption className="mt-4 text-center text-base text-stone-600">{caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Previous and next */}
      <nav aria-label={t("case.back")} className={`${column} grid gap-3 pt-20 sm:grid-cols-2 sm:gap-5 sm:pt-28`}>
        {previous && <ProjectLink project={previous} label={t("case.previous")} />}
        {next && <ProjectLink project={next} label={t("case.next")} end />}
      </nav>
    </article>
  )
}
