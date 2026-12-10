import { Home } from "@/components/portfolio/home"
import { getPageMetadata } from "@/lib/seo"

export const metadata = getPageMetadata("zh-CN")

export default function Page() {
  return <Home locale="zh-CN" />
}
