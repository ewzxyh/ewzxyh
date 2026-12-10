import { Home } from "@/components/portfolio/home"
import { getPageMetadata } from "@/lib/seo"

export const metadata = getPageMetadata("ja")

export default function Page() {
  return <Home locale="ja" />
}
