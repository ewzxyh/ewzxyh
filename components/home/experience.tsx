import Image from "next/image"
import { AltArrowDownIcon } from "@/components/ui/icons"
import { translate } from "@/lib/content-i18n"
import { education, educationStatusKeys, formatPeriod, projects, workExperience } from "@/lib/profile"
import { projectPath, type SiteLocale } from "@/lib/site"
import type { TranslationKey } from "@/lib/translations"
import { column, SectionTitle } from "./ui"

// Every mark is cut to its artwork and fits the same box, so they all keep the same distance from the tile's edge.
function Logo({ src, bg }: { src?: string; bg?: string }) {
  return (
    <span className="grid size-14 flex-none place-items-center rounded-2xl bg-stone-100 inset-ring inset-ring-stone-950/5" style={{ background: bg }}>
      {src ? <Image src={src} alt="" width={64} height={64} className="size-8 object-contain" /> : null}
    </span>
  )
}

// Where the work happened: one row per role, with who, what and when always in view. A row opens to the story of the
// role and to the project pages it produced.
export function Experience({ locale, t }: { locale: SiteLocale; t: (key: TranslationKey) => string }) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="pt-24 sm:pt-32">
      <div className={column}>
        <SectionTitle id="experience-title" title={t("experience.work")} />

        <ul className="mt-10 border-t border-stone-200 sm:mt-14">
          {workExperience.map((job) => {
            const related = projects.filter((project) => job.projects?.includes(project.id))
            return (
              <li key={job.company} className="border-b border-stone-200">
                <details className="group/job">
                  <summary className="flex cursor-pointer list-none items-center gap-4 rounded-2xl py-5 [-webkit-tap-highlight-color:transparent] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2 sm:gap-5 sm:py-6 [&::-webkit-details-marker]:hidden">
                    <Logo src={job.logo} bg={job.logoBg} />
                    <span className="min-w-0 flex-1">
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-stone-950 sm:text-xl">{job.company}</h3>
                      <span className="mt-0.5 block text-pretty text-base text-stone-600">{t(job.roleKey)}</span>
                      <span className="mt-0.5 block text-sm tabular-nums text-stone-500 sm:hidden">{formatPeriod(job.period, locale)}</span>
                    </span>
                    <span className="hidden flex-none text-base tabular-nums text-stone-500 sm:block">{formatPeriod(job.period, locale)}</span>
                    <AltArrowDownIcon aria-hidden="true" strokeWidth={2} className="size-5 flex-none text-stone-500 transition-transform duration-200 ease-ui group-open/job:rotate-180 motion-reduce:transition-none" />
                  </summary>
                  <div className="pb-7 sm:pl-[4.75rem]">
                    <p className="max-w-2xl text-pretty leading-7 text-stone-600">{t(job.descKey)}</p>
                    {related.length > 0 ? (
                      <ul className="mt-3 flex flex-wrap gap-x-6">
                        {related.map((project) => (
                          <li key={project.id}>
                            <a
                              href={projectPath(locale, project.id)}
                              className="inline-flex min-h-11 items-center rounded-lg font-medium text-stone-950 underline decoration-stone-300 underline-offset-4 transition-colors duration-150 hover:decoration-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2"
                            >
                              {translate(project.title, locale)}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </details>
              </li>
            )
          })}
        </ul>

        <h3 className="mt-14 text-2xl font-semibold tracking-[-0.03em] text-stone-950 sm:mt-16 sm:text-3xl">{t("experience.education")}</h3>
        <ul className="mt-6 grid gap-3 sm:gap-5 lg:grid-cols-2">
          {education.map((item) => (
            <li key={item.institution} className="flex items-start gap-4 rounded-4xl bg-stone-100 p-6 sm:p-7">
              <Logo src={item.logo} bg={item.logoBg} />
              <div className="min-w-0">
                <h4 className="text-pretty text-lg font-semibold tracking-[-0.02em] text-stone-950">{item.institution}</h4>
                <p className="mt-0.5 text-pretty text-base text-stone-600">{t(item.degreeKey)}</p>
                <p className="mt-2 text-sm tabular-nums text-stone-500">
                  {formatPeriod(item.period, locale)}
                  {item.status ? <span className="font-medium text-stone-950"> · {t(educationStatusKeys[item.status])}</span> : null}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
