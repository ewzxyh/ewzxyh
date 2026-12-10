"use client"

import { Menu } from "@base-ui/react/menu"
import { usePathname } from "next/navigation"
import { GlobalIcon } from "@/components/ui/icons"
import { rememberLocale, useI18n } from "@/lib/i18n"
import { htmlLangs, localeNames, localePaths, locales, pathInLocale, type SiteLocale } from "@/lib/site"

const codes: Record<SiteLocale, string> = { "pt-BR": "PT", "en-US": "EN", es: "ES", "zh-CN": "ZH", ja: "JA" }

// The house look: rounded, soft shadows. The popup is drawn outside .house (a portal), so it carries the face and the
// radius scale itself.
const style = {
  trigger:
    "h-12 gap-2 rounded-2xl border border-stone-200 px-3.5 text-base font-semibold text-stone-950 hover:bg-stone-100 data-[popup-open]:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2",
  popup: "rounded-2xl bg-white p-1.5 font-house shadow-float [--radius:0.5rem]",
  item: "rounded-xl px-3 text-base font-medium text-stone-700 data-[highlighted]:bg-stone-100 data-[highlighted]:text-stone-950 aria-[current]:text-stone-950",
}

// Every language is its own page, so the items are plain links to the same page in the other languages. The popup
// grows out of the button that opened it (transform-origin from Base UI) and is quick: it is opened on purpose.
export function LanguageMenu() {
  const { locale, t } = useI18n()
  const pathname = usePathname()

  return (
    <Menu.Root>
      <Menu.Trigger
        className={`inline-flex shrink-0 select-none items-center transition-[background-color,color,border-color,scale] duration-150 ease-ui active:scale-[0.97] motion-reduce:transition-none ${style.trigger}`}
      >
        <GlobalIcon aria-hidden="true" className="size-4.5" />
        {/* ai-design-check-ignore-next-line sentence-case -- language codes are written in capitals */}
        <span aria-hidden="true">{codes[locale]}</span>
        <span className="sr-only">
          {t("nav.language")}: {localeNames[locale]}
        </span>
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8} className="z-50">
          <Menu.Popup
            // ai-design-check-ignore-next-line focus-ring-removed -- a container: the focus is shown on the item inside it
            className={`min-w-40 origin-(--transform-origin) outline-none transition-[opacity,scale] duration-150 ease-ui data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 motion-reduce:transition-none ${style.popup}`}
          >
            {locales.map((code) => (
              <Menu.LinkItem
                key={code}
                href={pathInLocale(pathname, code) ?? localePaths[code]}
                hrefLang={htmlLangs[code]}
                lang={htmlLangs[code]}
                aria-current={code === locale ? "true" : undefined}
                onClick={() => rememberLocale(code)}
                // ai-design-check-ignore-next-line focus-ring-removed -- the focused item is the highlighted one (data-highlighted)
                className={`flex h-11 cursor-pointer select-none items-center justify-between gap-6 outline-none ${style.item}`}
              >
                {localeNames[code]}
                <span aria-hidden="true" className="text-xs opacity-60">
                  {codes[code]}
                </span>
              </Menu.LinkItem>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
