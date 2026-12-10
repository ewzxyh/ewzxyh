"use client"

import type { ReactNode } from "react"
import { useLoading } from "@/components/portfolio/loading-context"

// Wraps a page (the home, a project, the 404) in the house look (globals.css, .house). `data-revealed` appears when the loader starts to wipe
// away, which is when the header and the opening block play their entrance (.rise).
export function HomeShell({ children }: { children: ReactNode }) {
  const { isRevealing } = useLoading()
  return (
    <div data-revealed={isRevealing ? "" : undefined} className="house relative z-10 min-h-screen overflow-x-clip">
      {children}
    </div>
  )
}
