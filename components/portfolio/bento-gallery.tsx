"use client"

import { gsap } from "gsap"
import { Flip } from "gsap/dist/Flip"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import { useEffect, useRef } from "react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { useI18n } from "@/lib/i18n"
import { onIdle } from "@/lib/idle"
import { useLoading } from "./loading-context"
import { ScrollFillLogo } from "./scroll-fill-logo"

gsap.registerPlugin(ScrollTrigger, Flip)

// Digital art pieces around the logo tile. The files are already grayscale: a CSS filter on images that the Flip
// resizes every scroll frame cost long frames on desktop. `position` is the vertical focus (0% = top); `alt` is the
// message that describes the piece.
const tiles = [
  { src: "/gallery/ewzxyh (1).webp", alt: "gallery.knight", position: "45%" },
  { src: "/gallery/ewzxyh (3).webp", alt: "gallery.husky", position: "45%" },
  "logo",
  { src: "/gallery/ewzxyh (6).webp", alt: "gallery.keychain", position: "72%" },
  { src: "/gallery/ewzxyh (5).webp", alt: "gallery.circuits", position: "center" },
  { src: "/gallery/ewzxyh (4).webp", alt: "gallery.horned", position: "center" },
  { src: "/gallery/ewzxyh (8).webp", alt: "gallery.album", position: "88%" },
  { src: "/gallery/ewzxyh (2).webp", alt: "gallery.chrome", position: "28%" },
] as const

export function BentoGallery() {
  const { t } = useI18n()
  const reducedMotion = useReducedMotion()
  const { isLoadingComplete } = useLoading()
  const pinRef = useRef<HTMLDivElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Blowing the grid up with the scroll is motion the visitor can opt out of: the grid stays still. The grid is far
    // below the first screen, so its setup (Flip measures every tile) waits for the loader to finish and the main
    // thread to be free; the page already has its final height (.bento-pin in globals.css).
    if (reducedMotion || !isLoadingComplete) return

    let flipCtx: gsap.Context | null = null

    function createFlipAnimation() {
      const galleryElement = galleryRef.current
      if (!galleryElement) return

      const galleryItems = galleryElement.querySelectorAll(".bento-item")

      flipCtx?.revert()
      // A reverted Flip stays attached to its elements (`_flip`). Left there, the next Flip.getState() "finishes" it
      // and re-applies its old final layout, so the new animation would start from the previous viewport's size.
      for (const item of galleryItems) {
        delete (item as Element & { _flip?: unknown })._flip
      }
      gsap.set(galleryItems, { clearProps: "all" })
      galleryElement.classList.remove("bento-final")

      flipCtx = gsap.context(() => {
        galleryElement.classList.add("bento-final")
        const flipState = Flip.getState(galleryItems)
        galleryElement.classList.remove("bento-final")

        const flip = Flip.to(flipState, {
          simple: true,
          ease: "expoScale(1, 5)",
        })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        })

        tl.add(flip)

        return () => gsap.set(galleryItems, { clearProps: "all" })
      })
    }

    const cancelIdle = onIdle(createFlipAnimation)

    // The final Flip state depends on the viewport size, so rebuild it when the size really changes.
    // Touch browsers fire resize while the URL bar collapses (height only): the layout is still valid.
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches
    let lastWidth = window.innerWidth
    let lastHeight = window.innerHeight
    let resizeTimeout: number | undefined

    const handleResize = () => {
      const widthChanged = window.innerWidth !== lastWidth
      const heightChanged = !coarsePointer && window.innerHeight !== lastHeight
      if (!widthChanged && !heightChanged) return

      lastWidth = window.innerWidth
      lastHeight = window.innerHeight
      window.clearTimeout(resizeTimeout)
      resizeTimeout = window.setTimeout(() => {
        createFlipAnimation()
        ScrollTrigger.refresh()
      }, 250)
    }
    window.addEventListener("resize", handleResize)

    return () => {
      cancelIdle()
      window.clearTimeout(resizeTimeout)
      window.removeEventListener("resize", handleResize)
      flipCtx?.revert()
    }
  }, [reducedMotion, isLoadingComplete])

  return (
    <div ref={pinRef} className="bento-pin">
      <div className="bento-wrap bg-white">
        <div ref={galleryRef} className="bento-gallery">
          {tiles.map((tile) => (
            <div key={tile === "logo" ? tile : tile.src} className="bento-item">
              {tile === "logo" ? (
                // The logo draws itself as the tile grows to fill the screen.
                <div className="flex size-full items-center justify-center bg-card text-foreground">
                  <ScrollFillLogo />
                </div>
              ) : (
                <Image
                  src={tile.src}
                  alt={t(tile.alt)}
                  fill
                  sizes="(max-width: 768px) 70vw, 45vw"
                  className="object-cover"
                  style={{ objectPosition: `center ${tile.position}` }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
