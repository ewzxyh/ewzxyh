import { Home } from "@/components/portfolio/home"
import { getPageMetadata } from "@/lib/seo"

export const metadata = getPageMetadata("es")

export default function Page() {
  return <Home locale="es" />
}
