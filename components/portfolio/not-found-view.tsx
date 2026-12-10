"use client"

import dynamic from "next/dynamic"
import { HomeShell } from "@/components/home/home-shell"
import { SiteHeader } from "@/components/home/site-header"
import { Action, column, Mark } from "@/components/home/ui"
import { Home2Icon } from "@/components/ui/icons"
import { useMounted } from "@/hooks/use-mounted"
import { useI18n } from "@/lib/i18n"
import { localePaths } from "@/lib/site"
import animationData from "@/public/Not found.json"

const Lottie = dynamic(() => import("lottie-react"), { ssr: false })

// Body of the 404 page, in the house look of the home page; app/global-not-found.tsx wraps it in the document shell.
export function NotFoundView() {
  const { t, locale } = useI18n()
  const mounted = useMounted()

  return (
    <HomeShell>
      <SiteHeader page="other" />
      <main id="content" tabIndex={-1} className={`${column} grid min-h-screen place-items-center pt-28 pb-16 text-center focus-visible:outline-none`}>
        <div className="flex w-full max-w-md flex-col items-center">
          {/* The space is kept while the animation loads, so the text does not jump. */}
          <div className="size-48 sm:size-72">{mounted && <Lottie animationData={animationData} loop={true} autoplay={true} className="size-full" />}</div>
          <h1 className="text-7xl font-semibold leading-none tracking-[-0.045em] text-stone-950 sm:text-8xl">
            404
            <Mark />
          </h1>
          <p className="mt-5 text-pretty text-xl font-medium text-stone-950">{t("notFound.title")}</p>
          <p className="mt-2 text-pretty text-lg leading-7 text-stone-600">{t("notFound.description")}</p>
          <Action href={localePaths[locale]} className="mt-8" icon={<Home2Icon strokeWidth={2} className="size-5 flex-none" />}>
            {t("notFound.backHome")}
          </Action>
        </div>
      </main>
    </HomeShell>
  )
}
