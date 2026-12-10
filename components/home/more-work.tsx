import Image from "next/image"
import { getCaseStudy, getProject } from "@/lib/case-studies"
import { resolveTexts } from "@/lib/content-i18n"
import { projectPath, type SiteLocale } from "@/lib/site"
import type { TranslationKey } from "@/lib/translations"
import { column, SectionTitle } from "./ui"

// Partner and client products, each with its case study.
const more = ["seloesgo", "casezap", "chatcase", "loteria-amazonas", "loteria-caseshop", "caseshop", "lorenzpay"]

export function MoreWork({ locale, t }: { locale: SiteLocale; t: (key: TranslationKey) => string }) {
  return (
    <section aria-labelledby="more-title" className="pt-24 sm:pt-32">
      <div className={column}>
        <SectionTitle id="more-title" title={t("more.title")} />

        <ul className="mt-12 grid gap-3 sm:mt-16 sm:gap-5 lg:grid-cols-2">
          {more.map((slug) => {
            const project = resolveTexts(getProject(slug), locale)
            const shot = resolveTexts(getCaseStudy(slug)?.media.desktop, locale)
            if (!project) return null
            return (
              // The capture describes the product. Without one (an internal system), the card takes the whole row and
              // says in words what the product is.
              <li key={slug} className={shot ? "min-w-0" : "min-w-0 lg:col-span-2"}>
                <a
                  href={projectPath(locale, slug)}
                  className="group/card flex h-full flex-col overflow-hidden rounded-4xl bg-stone-100 transition-[background-color,scale] duration-150 ease-ui [-webkit-tap-highlight-color:transparent] hover:bg-stone-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2 active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100"
                >
                  <div className={`p-7 sm:p-8 ${shot ? "pb-6 sm:pb-7" : "lg:grid lg:grid-cols-2 lg:items-end lg:gap-12"}`}>
                    <div>
                      <p className="text-sm font-medium text-stone-500">
                        {project.kind} · {project.context}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-stone-950">{project.title}</h3>
                    </div>
                    {shot ? null : <p className="mt-3 text-pretty text-base leading-6 text-stone-600 lg:mt-0">{project.description}</p>}
                  </div>
                  {shot ? (
                    <div className="mt-auto px-7 sm:px-8">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        sizes="(min-width: 1024px) 480px, 90vw"
                        className="aspect-[16/9] w-full rounded-t-2xl object-cover object-top shadow-float"
                      />
                    </div>
                  ) : null}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
