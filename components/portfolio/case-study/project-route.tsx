import { notFound } from "next/navigation"
import { Suspense } from "react"
import { Contact } from "@/components/home/contact"
import { HomeShell } from "@/components/home/home-shell"
import { SiteFooter } from "@/components/home/site-footer"
import { SiteHeader } from "@/components/home/site-header"
import { panelOf } from "@/components/home/work"
import { adjacentProjects, getCaseStudy, getProject } from "@/lib/case-studies"
import { getCaseStudyJsonLd } from "@/lib/case-study-seo"
import { resolveTexts } from "@/lib/content-i18n"
import type { SiteLocale } from "@/lib/site"
import { type TranslationKey, translations } from "@/lib/translations"
import { CaseStudyPage } from "./case-study-page"

type Params = Promise<{ slug: string }>

// The project URL is read inside <Suspense>: the route's static shell (the blank page below) stays instant for
// navigations and prefetches, while every known slug is still prerendered in full at build time (generateStaticParams
// + ensureStatic = "navigation" on the root layouts).
async function ProjectBody({ params, locale }: { params: Params; locale: SiteLocale }) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  const project = getProject(slug)
  if (!study || !project) notFound()
  const jsonLd = getCaseStudyJsonLd(slug, locale)
  const { previous, next } = adjacentProjects(slug)
  const t = (key: TranslationKey) => translations[locale][key]

  // The same shell as the home page: its header, its contact panel and its footer around the story. Everything the
  // page prints is already in its language: the client component receives plain strings.
  return (
    <>
      <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
      <HomeShell>
        <SiteHeader page="project" />
        <main id="content" tabIndex={-1} className="focus-visible:outline-none">
          <CaseStudyPage
            study={resolveTexts(study, locale)}
            project={resolveTexts(project, locale)}
            previous={resolveTexts(previous, locale)}
            next={resolveTexts(next, locale)}
            panel={panelOf(slug)}
          />
          <Contact locale={locale} t={t} />
        </main>
        <SiteFooter />
      </HomeShell>
    </>
  )
}

function ProjectShell() {
  return <div className="house relative z-10 min-h-screen" />
}

export function ProjectRoute({ params, locale }: { params: Params; locale: SiteLocale }) {
  return (
    <Suspense fallback={<ProjectShell />}>
      <ProjectBody params={params} locale={locale} />
    </Suspense>
  )
}
