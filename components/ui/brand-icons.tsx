// Brand marks drawn to the Solar Linear grid (24 px, 1.5 px stroke, round caps and joins): Solar has no brand logos.
// They go through Solar's own IconBase, so they take the same props and sizes as every other icon on the site.
// WhatsApp adapts Chat Round and Phone from the Solar Icon Set by 480 Design (CC BY 4.0).

import IconBase from "@solar-icons/react/lib/IconBase"
import type { IconProps } from "@solar-icons/react/lib/types"

const line = { stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const

export function WhatsappIcon(props: IconProps) {
  return (
    <IconBase {...line} {...props}>
      <path d="M12 22c5.5228 0 10-4.4772 10-10 0-5.52285-4.4772-10-10-10-5.52285 0-10 4.47715-10 10 0 1.5997.37562 3.1116 1.04346 4.4525.17748.3563.23655.7636.13366 1.1481l-.59561 2.2261c-.25856.9663.6255 1.8503 1.59184 1.5918l2.22604-.5956c.38454-.1029.79182-.0438 1.14814.1336 1.34084.6679 2.85277 1.0435 4.45247 1.0435Z" />
      <path d="M15.18 17.02c.29-.03.54-.18.74-.4l.8-.84c.53-.56.38-1.53-.31-1.93l-1.07-.61c-.45-.26-1-.18-1.35.19l-.25.27c0 0-.61.63-2.26-1.11-1.66-1.74-1.05-2.38-1.05-2.38l.16-.17c.39-.41.43-1.08.09-1.57l-.71-1c-.43-.6-1.25-.68-1.74-.17l-.88.93c-.25.25-.41.58-.39.95.05.94.45 2.97 2.7 5.33 2.37 2.5 4.61 2.6 5.52 2.51Z" />
    </IconBase>
  )
}

export function LinkedinIcon(props: IconProps) {
  return (
    <IconBase {...line} {...props}>
      <rect x="2" y="2" width="20" height="20" rx="3" />
      <path d="M6.9 7.1h.2M7 10.5v7.1m4.2 0v-7.1m0 3.1c0-1.9 1.3-3.2 3.2-3.2s3 1.2 3 3.2v4" />
    </IconBase>
  )
}

export function GithubIcon(props: IconProps) {
  return (
    <IconBase {...line} {...props}>
      <path d="M9.3 21.8v-3.3c0-1.1.3-2 .9-2.7-3.2-.4-6.7-1.6-6.7-6.5 0-1.4.5-2.6 1.5-3.6-.4-1.1-.4-2.4.1-3.6 1.3 0 2.7.7 3.9 1.6 2.3-.6 4.7-.6 7 0 1.2-.9 2.6-1.6 3.9-1.6.5 1.2.5 2.5.1 3.6 1 1 1.5 2.2 1.5 3.6 0 4.9-3.5 6.1-6.7 6.5.6.7.9 1.6.9 2.7v3.3M9.3 19c-2.1.6-3.6 0-4.5-1.6-.7-1.3-1.4-2-2.6-2.2" />
    </IconBase>
  )
}

export function XIcon(props: IconProps) {
  return (
    <IconBase {...line} {...props}>
      <path d="M2.2 2.75h4.45l15.15 18.5h-4.45zm18.1 0-7.14 7.95m-2.32 2.6-7.14 7.95" />
    </IconBase>
  )
}

export function InstagramIcon(props: IconProps) {
  return (
    <IconBase {...line} {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5.7" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M17.45 6.5h.2" />
    </IconBase>
  )
}
