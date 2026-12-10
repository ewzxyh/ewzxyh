"use client"

import Image from "next/image"
import { type CSSProperties, useEffect, useRef } from "react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

const TURN = 110_000 // ms for one full turn
const COAST = 325 // ms: the time constant of the decay that brings a thrown reel back to its own speed
const MAX_THROW = 120 // a throw is capped at this many times the reel's own speed (about three screens of travel)

// Hides the facets that are behind the camera, so the browser never has to draw them.
function sideOf(index: number, count: number, angle: number) {
  const off = ((((index * 360) / count - angle) % 360) + 540) % 360 - 180
  return Math.abs(off) > 90 ? "hidden" : ""
}

// The screens as the inner wall of a cylinder: the one in front at its real size, the sides taller. It turns on its
// own (on the compositor, no work per frame), stops while held, follows the pointer when dragged and, thrown, keeps
// the hand's speed and eases back to its own. The geometry is in globals.css (.reel).
export function Reel({ label, shots }: { label: string; shots: { alt: string; src: string }[] }) {
  const host = useRef<HTMLDivElement>(null)
  const wall = useRef<HTMLUListElement>(null)
  // True when the visitor paused the animations (the header button) or the system asks for less motion.
  const paused = useReducedMotion()
  // Each screen appears twice: the facets stay wide and the ring still closes.
  const count = shots.length * 2

  useEffect(() => {
    const el = host.current
    const ring = wall.current
    if (!el || !ring) return
    const facets = [...ring.children] as HTMLElement[]
    const spin = ring.animate([{ transform: "rotateY(0deg)" }, { transform: "rotateY(360deg)" }], {
      duration: TURN,
      iterations: Number.POSITIVE_INFINITY,
    })
    let shown = false
    let held = -1 // the pointer that holds the reel: a second finger does not take it over
    let lastX = 0
    let lastT = 0
    let speed = 1 // of the hand, in the reel's own speed: 1 is how fast it turns alone
    let radius = 0
    let timer = 0
    let frame = 0
    const cull = () => {
      const angle = (Number(spin.currentTime) / TURN) * 360
      facets.forEach((facet, index) => {
        facet.style.visibility = sideOf(index, count, angle)
      })
    }
    const turnBy = (ms: number) => {
      spin.currentTime = (((Number(spin.currentTime) + ms) % TURN) + TURN) % TURN
      cull()
    }
    // only turn while on screen, not held, and motion is welcome
    const run = () => {
      window.clearInterval(timer)
      cancelAnimationFrame(frame)
      if (shown && held < 0 && !paused) {
        spin.play()
        // a facet takes seconds to reach the side, so this does not need to run every frame
        timer = window.setInterval(cull, 400)
      } else spin.pause()
    }
    // a thrown reel turns by hand, frame by frame, until it is back at its own speed; then the compositor takes over
    const coast = (from: number) => {
      frame = requestAnimationFrame((now) => {
        const dt = Math.min(Math.max(now - from, 0), 64)
        turnBy(speed * dt)
        speed += (1 - speed) * (1 - Math.exp(-dt / COAST))
        if (Math.abs(speed - 1) < 0.2) run()
        else coast(now)
      })
    }
    const seen = new IntersectionObserver(([entry]) => {
      shown = entry.isIntersecting
      run()
    })
    const down = (event: PointerEvent) => {
      if (held >= 0 || event.button) return
      held = event.pointerId
      lastX = event.clientX
      lastT = event.timeStamp
      speed = 1
      radius = facets[0].offsetWidth / (2 * Math.tan(Math.PI / count))
      el.setPointerCapture(event.pointerId)
      run()
    }
    // a drag turns the ring by scrubbing its time, so the screen in front follows the pointer
    const move = (event: PointerEvent) => {
      if (event.pointerId !== held || !radius) return
      const turned = -((event.clientX - lastX) / radius / (2 * Math.PI)) * TURN
      const dt = event.timeStamp - lastT
      if (dt > 0) speed = Math.max(-MAX_THROW, Math.min(MAX_THROW, 0.7 * (turned / dt) + 0.3 * speed))
      turnBy(turned)
      lastX = event.clientX
      lastT = event.timeStamp
    }
    const up = (event: PointerEvent) => {
      if (event.pointerId !== held) return
      held = -1
      // a throw is a release while the hand still moves; with motion reduced the reel stays where it was left
      if (shown && !paused && event.timeStamp - lastT < 80 && Math.abs(speed - 1) > 1) coast(event.timeStamp)
      else run()
    }

    spin.pause()
    seen.observe(el)
    el.addEventListener("pointerdown", down)
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerup", up)
    el.addEventListener("pointercancel", up)
    return () => {
      window.clearInterval(timer)
      cancelAnimationFrame(frame)
      seen.disconnect()
      spin.cancel()
      el.removeEventListener("pointerdown", down)
      el.removeEventListener("pointermove", move)
      el.removeEventListener("pointerup", up)
      el.removeEventListener("pointercancel", up)
    }
  }, [count, paused])

  return (
    <div ref={host} className="reel cursor-grab touch-pan-y select-none active:cursor-grabbing [&_img]:pointer-events-none" style={{ "--n": count } as CSSProperties}>
      <div className="reel-axis">
        <ul ref={wall} aria-label={label}>
          {[...shots, ...shots].map((shot, index) => (
            <li
              // biome-ignore lint/suspicious/noArrayIndexKey: the list is fixed and holds every screen twice
              key={index}
              aria-hidden={index >= shots.length || undefined}
              style={{ "--i": index, visibility: sideOf(index, count, 0) || undefined } as CSSProperties}
            >
              <Image
                src={shot.src}
                alt={index < shots.length ? shot.alt : ""}
                width={1440}
                height={900}
                sizes="(min-width: 1024px) 46vw, (min-width: 640px) 60vw, 80vw"
                loading="eager"
                className="size-full object-cover object-top"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
