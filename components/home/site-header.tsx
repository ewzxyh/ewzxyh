"use client"

import { useEffect, useRef, useState } from "react"
import { LanguageMenu } from "@/components/portfolio/language-menu"
import { MotionToggle } from "@/components/portfolio/motion-toggle"
import { useI18n, type TranslationKey } from "@/lib/i18n"
import { localePaths } from "@/lib/site"
import { Action } from "./ui"

const sections: { id: string; label: TranslationKey }[] = [
  { id: "projects", label: "nav.projects" },
  { id: "about-content", label: "nav.about" },
  { id: "experience", label: "nav.experience" },
  { id: "contact", label: "nav.contact" },
]

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2"
const toolButton = "size-12 rounded-2xl border-stone-200 bg-transparent text-stone-950 hover:border-stone-200 hover:bg-stone-100 hover:text-stone-950 sm:size-12"
const bar = "absolute inset-x-0 h-0.5 rounded-full bg-stone-950 transition duration-300 ease-ui group-aria-expanded/burger:bg-white motion-reduce:transition-none"

// The floating pill of the product sites (casepay.com.br, lotohub.com.br): sections in a row on wide screens, behind
// the burger on narrow ones. The open menu closes with Escape, a press outside it or a scroll away from it. Away from
// the home page the section links lead back to it; a project page has its own contact panel.
export function SiteHeader({ page = "home" }: { page?: "home" | "project" | "other" }) {
  const { t, locale } = useI18n()
  const to = (id: string) => (page === "home" || (page === "project" && id === "contact") ? `#${id}` : `${localePaths[locale]}#${id}`)
  const [open, setOpen] = useState(false)
  const pill = useRef<HTMLDivElement>(null)
  const burger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const openedAt = window.scrollY
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpen(false)
      burger.current?.focus()
    }
    const onPointer = (event: PointerEvent) => {
      if (!pill.current?.contains(event.target as Node)) setOpen(false)
    }
    const onScroll = () => {
      if (Math.abs(window.scrollY - openedAt) > 160) setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointer)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointer)
      window.removeEventListener("scroll", onScroll)
    }
  }, [open])

  return (
    <header className="rise pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        ref={pill}
        data-open={open}
        className="pointer-events-auto mx-auto w-full max-w-6xl rounded-3xl border border-stone-200 bg-white p-2 shadow-float"
      >
        <div className="flex items-center justify-between gap-2">
          <a href={localePaths[locale]} aria-label={t("nav.home")} className={`flex h-12 shrink-0 items-center gap-3 rounded-2xl pr-3 pl-2 ${focusRing}`}>
            {/* biome-ignore lint/performance/noImgElement: a 2 KB SVG mark, nothing for the image optimizer to do */}
            <img src="/ewzxyh-icon-black.svg" alt="" width={172} height={182} className="h-7 w-auto" />
            <span className="text-lg font-semibold tracking-[-0.02em] text-stone-950 max-[359px]:hidden">Enzo Yoshida</span>
          </a>

          <nav aria-label={t("nav.main")} className="hidden items-center lg:flex">
            {sections.map((section) => (
              <a
                key={section.id}
                href={to(section.id)}
                className={`flex h-12 items-center rounded-2xl px-4 text-base font-medium text-stone-600 transition-colors duration-150 hover:bg-stone-100 hover:text-stone-950 ${focusRing}`}
              >
                {t(section.label)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <MotionToggle className={`hidden sm:inline-flex ${toolButton}`} />
            <LanguageMenu />
            {/* On phones the action is inside the menu. The wrapper hides it: the button's own display would win. */}
            <div className="hidden shrink-0 sm:block">
              <Action href={to("contact")} size="md">
                {t("nav.cta")}
              </Action>
            </div>
            <button
              ref={burger}
              type="button"
              aria-controls="site-menu"
              aria-expanded={open}
              aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
              onClick={() => setOpen((value) => !value)}
              className={`group/burger inline-flex size-12 shrink-0 items-center justify-center rounded-2xl border border-stone-200 transition-[background-color,border-color,scale] duration-150 ease-ui hover:bg-stone-100 active:scale-[0.97] aria-expanded:border-stone-950 aria-expanded:bg-stone-950 aria-expanded:hover:bg-stone-800 motion-reduce:transition-none lg:hidden ${focusRing}`}
            >
              <span aria-hidden="true" className="relative block h-3.5 w-5">
                <span className={`${bar} top-0 group-aria-expanded/burger:translate-y-1.5 group-aria-expanded/burger:rotate-45`} />
                <span className={`${bar} top-1.5 group-aria-expanded/burger:scale-x-0 group-aria-expanded/burger:opacity-0`} />
                <span className={`${bar} top-3 group-aria-expanded/burger:-translate-y-1.5 group-aria-expanded/burger:-rotate-45`} />
              </span>
            </button>
          </div>
        </div>

        {/* Closed, the menu is inert: its links can not take the keyboard focus while they are invisible. */}
        <div
          id="site-menu"
          inert={!open}
          data-open={open}
          className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-ui data-[open=true]:grid-rows-[1fr] motion-reduce:transition-none lg:hidden"
        >
          <div className="min-h-0 overflow-hidden">
            <nav aria-label={t("nav.mobile")} className="px-1 pt-3 pb-1">
              <ul className="grid gap-x-2 sm:grid-cols-2">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={to(section.id)}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-12 items-center rounded-2xl px-2 text-lg font-medium text-stone-950 transition-colors hover:bg-stone-100 ${focusRing}`}
                    >
                      {t(section.label)}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center gap-2 sm:hidden">
                <MotionToggle className={toolButton} />
                <Action href={to("contact")} size="md" className="flex-1">
                  {t("nav.cta")}
                </Action>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
