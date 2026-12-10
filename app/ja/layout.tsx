import type { Metadata, Viewport } from "next"
import { RootDocument } from "@/app/root-document"
import { siteMetadata, siteViewport } from "@/lib/seo"

// Root layout of the Japanese page ("/ja"); see app/(pt)/layout.tsx.
export const metadata: Metadata = siteMetadata
export const viewport: Viewport = siteViewport
// Fully static, like the Portuguese layout (see app/(pt)/layout.tsx).
export const ensureStatic = "navigation"

export default function JapaneseLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="ja">{children}</RootDocument>
}
