"use client"

import dynamic from "next/dynamic"
import { type ComponentType, useEffect, useRef, useState } from "react"
import "./lazy-scene.css"

const SCENES = {
  casepay: dynamic(() => import("./casepay-scene").then((m) => m.CasePayScene), { ssr: false }),
  grapnel: dynamic(() => import("./grapnel-scene").then((m) => m.GrapnelScene), { ssr: false }),
  lotohub: dynamic(() => import("./lotohub-scene").then((m) => m.LotoHubScene), { ssr: false }),
  openbot: dynamic(() => import("./ops-scene").then((m) => m.OpsScene), { ssr: false }),
} satisfies Record<string, ComponentType>

export type SceneName = keyof typeof SCENES

// A scene is an illustration: it mounts only near the viewport, and assistive technology gets its label, not its parts.
export function LazyScene({ name, label }: { name: SceneName; label: string }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const el = hostRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true)
          io.disconnect()
        }
      },
      { rootMargin: "300px 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const SceneComponent = SCENES[name]

  return (
    <div ref={hostRef} role="img" aria-label={label} className="cc-scene-slot" data-scene={name}>
      {mounted ? <SceneComponent /> : null}
    </div>
  )
}
