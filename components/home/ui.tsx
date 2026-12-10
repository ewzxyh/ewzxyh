import type { ReactNode } from "react"
import { ArrowRightUpIcon } from "@/components/ui/icons"

// The page column: the same measure and side padding as the product sites.
export const column = "mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10"

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"

const variants = {
  // The one primary action of a block.
  ink: "bg-stone-950 text-white shadow-press hover:bg-stone-800 focus-visible:ring-stone-950",
  // A second action beside it.
  soft: "bg-white text-stone-950 shadow-raised hover:bg-stone-50 focus-visible:ring-stone-950",
  // The primary action on a dark or coloured panel.
  light: "bg-white text-stone-950 shadow-press hover:bg-stone-100 focus-visible:ring-white focus-visible:ring-offset-stone-950",
  // A second action on a dark or coloured panel.
  glass: "bg-white/12 text-white hover:bg-white/20 focus-visible:ring-white focus-visible:ring-offset-transparent",
} as const

// The button-looking link of the home page: it presses in a touch. It carries one icon at most: the one it is given,
// or the up-right arrow of a link that leaves the site. The label wraps when the button has no room (a narrow phone,
// a long translation) instead of pushing its panel wider.
export function Action({
  children,
  className = "",
  external,
  newTab,
  href,
  icon,
  size = "lg",
  variant = "ink",
}: {
  children: ReactNode
  className?: string
  // Leaves the site: opens in a new tab and says so.
  external?: boolean
  newTab?: string
  href: string
  icon?: ReactNode
  size?: "md" | "lg"
  variant?: keyof typeof variants
}) {
  const sizes = size === "lg" ? "min-h-14 gap-2.5 rounded-2xl px-5 py-2 text-base sm:px-7 sm:text-lg" : "min-h-12 gap-2 rounded-2xl px-5 py-2 text-base"
  return (
    <a
      href={href}
      {...(external ? { rel: "noopener noreferrer", target: "_blank" } : {})}
      className={`group/action inline-flex select-none items-center justify-center text-balance text-center font-semibold leading-tight tracking-[-0.01em] transition-[background-color,scale] duration-150 ease-ui [-webkit-tap-highlight-color:transparent] active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 ${sizes} ${variants[variant]} ${focusRing} ${className}`}
    >
      {icon}
      {children}
      {external && !icon ? (
        <ArrowRightUpIcon
          strokeWidth={2}
          className="size-5 flex-none transition-transform duration-200 ease-ui group-hover/action:-translate-y-0.5 group-hover/action:translate-x-0.5 motion-reduce:transition-none"
        />
      ) : null}
      {external && newTab ? <span className="sr-only"> ({newTab})</span> : null}
    </a>
  )
}

// The orange square of the brand (the footer, the share images) as the full stop of a headline. It hangs from an
// anchor with no width, so it never wraps to a line of its own when the last line of the title is full.
export function Mark() {
  return (
    <span aria-hidden="true" className="relative inline-block size-0">
      <span className="absolute bottom-0 left-[0.06em] size-[0.16em] bg-orange-500" />
    </span>
  )
}

// Section opener: a large title closed by the orange square. The section below it speaks for itself.
export function SectionTitle({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className="max-w-3xl text-balance text-4xl font-semibold leading-none tracking-[-0.04em] sm:text-6xl lg:text-7xl">
      {title}
      <Mark />
    </h2>
  )
}
