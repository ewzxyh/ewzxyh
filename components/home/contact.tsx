import Image from "next/image"
import { LinkedinIcon, WhatsappIcon } from "@/components/ui/icons"
import { contactEmail, contactLinks, type SiteLocale } from "@/lib/site"
import type { TranslationKey } from "@/lib/translations"
import { Action, Mark } from "./ui"

// The close of the page: one dark panel, two ways in (LinkedIn for a role, WhatsApp for a project) and the address
// for everything else.
export function Contact({ locale, t }: { locale: SiteLocale; t: (key: TranslationKey) => string }) {
  const links = contactLinks(locale)
  const newTab = t("projects.newTab")

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-3 pt-24 sm:px-5 sm:pt-32">
      <div className="overflow-hidden rounded-[32px] bg-stone-950 text-white">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:items-end lg:px-10 lg:py-24">
          <div className="lg:col-span-8">
            <h2 id="contact-title" className="max-w-[14ch] text-balance text-4xl font-semibold leading-none tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              {t("contact.home.title")}
              <Mark />
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-lg leading-7 text-white/70 sm:text-xl sm:leading-8">{t("contact.lede")}</p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Action href={links.linkedin} variant="light" external newTab={newTab} icon={<LinkedinIcon strokeWidth={2} className="size-5 flex-none" />}>
                {t("contact.hiring.cta")}
              </Action>
              <Action href={links.whatsapp} variant="glass" external newTab={newTab} icon={<WhatsappIcon strokeWidth={2} className="size-5 flex-none" />}>
                {t("contact.clients.cta")}
              </Action>
            </div>

            <a
              href={links.email}
              className="mt-6 inline-flex min-h-11 items-center rounded-lg text-white/80 underline decoration-white/30 underline-offset-4 transition-colors duration-150 hover:text-white hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
            >
              <span className="sr-only">{t("contact.email")}: </span>
              {contactEmail}
            </a>
          </div>

          <div className="hidden lg:col-span-4 lg:block">
            <Image
              src="/hero/enzo-yoshida-portrait.webp"
              alt=""
              width={1086}
              height={1448}
              sizes="340px"
              className="ml-auto aspect-[4/5] w-full max-w-[340px] rounded-4xl object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
