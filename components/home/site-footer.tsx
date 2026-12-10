"use client"

import Image from "next/image"
import { GithubIcon, InstagramIcon, LinkedinIcon, XIcon } from "@/components/ui/icons"
import { rememberLocale, useI18n } from "@/lib/i18n"
import { brandName, contactLinks, htmlLangs, localeNames, localePaths, locales, siteLastModified, socialProfiles } from "@/lib/site"
import { column } from "./ui"

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2"

// The foot of the home page: the studio, every language as a real link (so crawlers reach each version) and the
// profiles. The year is the one of the last content change: a clock is not allowed in a prerendered page.
export function SiteFooter() {
  const { t, locale } = useI18n()
  const social = [
    { icon: GithubIcon, href: socialProfiles.github, label: "GitHub" },
    { icon: LinkedinIcon, href: contactLinks(locale).linkedin, label: "LinkedIn" },
    { icon: XIcon, href: socialProfiles.x, label: "X" },
    { icon: InstagramIcon, href: socialProfiles.instagram, label: "Instagram" },
  ]

  return (
    <footer className={`${column} flex flex-col gap-6 py-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between`}>
      <div className="flex items-center gap-3">
        <Image src="/ewzxyh-icon-black.svg" alt="" width={32} height={32} className="size-8" />
        <p className="text-base text-stone-600">
          © {siteLastModified.slice(0, 4)} {brandName}
        </p>
      </div>

      <nav aria-label={t("nav.language")}>
        <ul className="flex flex-wrap gap-x-5">
          {locales.map((code) => (
            <li key={code}>
              <a
                href={localePaths[code]}
                hrefLang={htmlLangs[code]}
                lang={htmlLangs[code]}
                aria-current={code === locale ? "page" : undefined}
                onClick={() => rememberLocale(code)}
                className={`inline-flex min-h-11 items-center rounded-lg text-base underline-offset-4 hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-stone-950 ${code === locale ? "" : "text-stone-600 hover:text-stone-950"} ${focusRing}`}
              >
                {localeNames[code]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="-mx-2.5 flex items-center">
        {social.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} (${t("projects.newTab")})`}
              className={`grid size-11 place-items-center rounded-xl text-stone-500 transition-colors duration-150 hover:text-stone-950 ${focusRing}`}
            >
              <link.icon className="size-5" />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
