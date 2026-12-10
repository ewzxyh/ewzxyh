// Every icon on the site comes through here, and every one is drawn to the Solar grid.
//
// The Solar Icon Set is by 480 Design (CC BY 4.0). Each icon is imported from its own module, so only the ones listed
// here reach the bundle. Which style to use:
//
// - Linear (1.5px rounded strokes) is the default: controls and anything that sits beside text, at 16-20px. Arrows,
//   chevrons, the globe, play and pause, and the brand marks in buttons and in the footer.
// - Bold (solid) marks a state that is on or done, where a small icon must read at a glance: paid, published.
// - Bold Duotone is for an icon that stands alone as the subject of a tile, 24px or larger, at most one in a card.
// - Outline, Broken and Line Duotone are not used: they are Linear with less legibility at these sizes.
//
// Solar has no brand logos: those are in ./brand-icons, drawn to the same grid.

export type { Icon } from "@solar-icons/react/lib/types"
export { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down"
export { ArrowRightIcon } from "@solar-icons/react/linear/arrow-right"
export { ArrowRightUpIcon } from "@solar-icons/react/linear/arrow-right-up"
export { CheckIcon } from "@solar-icons/react/linear/check"
export { CloseIcon } from "@solar-icons/react/linear/close"
export { DatabaseIcon } from "@solar-icons/react/linear/database"
export { GlobalIcon } from "@solar-icons/react/linear/global"
export { Home2Icon } from "@solar-icons/react/linear/home-2"
export { LightbulbIcon } from "@solar-icons/react/linear/lightbulb"
export { MoonIcon } from "@solar-icons/react/linear/moon"
export { PaletteIcon } from "@solar-icons/react/linear/palette"
export { PauseIcon } from "@solar-icons/react/linear/pause"
export { PlayIcon } from "@solar-icons/react/linear/play"
export { SunIcon } from "@solar-icons/react/linear/sun"

export { CheckCircleIcon } from "@solar-icons/react/bold/check-circle"
export { QrCodeIcon } from "@solar-icons/react/bold-duotone/qr-code"
export { ServerCheckIcon } from "@solar-icons/react/bold-duotone/server-check"

export { GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon, XIcon } from "./brand-icons"
