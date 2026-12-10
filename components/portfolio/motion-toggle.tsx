"use client"

import { Button } from "@/components/ui/button"
import { PauseIcon, PlayIcon } from "@/components/ui/icons"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { useI18n } from "@/lib/i18n"
import { setMotionReduced } from "@/lib/motion"

// Pauses every animation that runs on its own (the hero background, the gallery vortex, blinking cursors) and the
// scroll-linked effects; pressing it again brings them back. The choice is remembered in this browser.
export function MotionToggle({ className }: { className?: string }) {
  const { t } = useI18n()
  const reduced = useReducedMotion()
  const label = reduced ? t("motion.play") : t("motion.pause")

  return (
    <Button variant="quiet" size="icon" className={className} onClick={() => setMotionReduced(!reduced)} title={label}>
      {reduced ? <PlayIcon aria-hidden="true" className="size-4" /> : <PauseIcon aria-hidden="true" className="size-4" />}
      <span className="sr-only">{label}</span>
    </Button>
  )
}
