import type { TranslationKey } from "@/lib/translations"
import { column, SectionTitle } from "./ui"

// The three roles Enzo is open to, one line each; the markdown twin of the page adds the proofs (b1 to b3). Names are
// job titles: the same in every language.
const roles = [
  { id: "ai", name: "AI Engineer" },
  { id: "product", name: "Product Engineer" },
  { id: "fde", name: "Forward Deployed Engineer" },
] as const

// Tools of the daily work. A no-break space keeps each "·" on the line of the word before it.
const stack = ["TypeScript", "Next.js", "React", "Go", "Rust", "PostgreSQL", "SQLite", "Supabase", "Expo", "Stripe", "PIX", "MCP", "AI SDK", "OpenBot", "Docker", "Cloudflare", "Coolify"]

export function Roles({ t }: { t: (key: TranslationKey) => string }) {
  return (
    <section id="about-content" aria-labelledby="roles-title" className="pt-24 sm:pt-32">
      <div className={column}>
        <SectionTitle id="roles-title" title={t("roles.title")} />

        <ul className="mt-12 grid gap-3 sm:mt-16 sm:gap-5 lg:grid-cols-3">
          {roles.map((role, index) => {
            // The first card carries the weight: AI engineering is the lead of the three.
            const dark = index === 0
            return (
              <li key={role.id} className={`flex flex-col rounded-4xl p-7 sm:p-9 ${dark ? "bg-stone-950 text-white" : "bg-stone-100 text-stone-950"}`}>
                <h3 className="text-3xl font-semibold leading-[1.05] tracking-[-0.035em]">{role.name}</h3>
                <p className={`mt-4 text-pretty text-lg leading-7 ${dark ? "text-white/80" : "text-stone-700"}`}>{t(`roles.${role.id}.line`)}</p>
              </li>
            )
          })}
        </ul>

        <p className="mt-8 text-pretty text-base leading-7 text-stone-500 sm:mt-10">{stack.join(" · ")}</p>
      </div>
    </section>
  )
}
