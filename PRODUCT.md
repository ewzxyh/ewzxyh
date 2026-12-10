# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences with equal weight (confirmed 2026-11-01):

- Companies and founders who could hire Ewzxyh Labs for a product (SaaS, dashboards, APIs, automations). They arrive from
  a shared link, LinkedIn or search, often on a phone, and want proof that the products are real and live.
- Recruiters and hiring managers evaluating Enzo Yoshida for an AI Engineer, Product Engineer or Forward Deployed
  Engineer role (three roles since 2026-12-09). They want the roles, the scope of each project and a quick way to
  reach him.

## Product Purpose

The personal portfolio of Enzo Hideki Yoshida (ewzxyh.com, `/` in Portuguese, `/en` in English, `/es` in Spanish, `/zh`
in Chinese, `/ja` in Japanese): show the products he built and runs, explain his part in each, and turn a visit into a
conversation (WhatsApp, e-mail or LinkedIn).

## Positioning

An AI Engineer, Product Engineer and Forward Deployed Engineer who founded three ecosystems in production (CasePay,
LotoHub, Grapnel) and owns their product and engineering, not only client mockups. The home page leads with those
three, then a fourth panel on the server and the OpenBot agents he runs under them (OpenBot is Nightly Labs' product:
"runs", never "built"); every project links to a live product or a case study with real captures. The reasons for this positioning are
in `docs/positioning-research.md`. The hero keeps "Três ecossistemas em produção. Um engenheiro." (his
decision); everywhere else the copy states what he did and what each product does and does not repeat "alone" or
"only engineer" (repeated, it reads as boasting).

## Operating Context

- Visitors read on phones first; the site must lead with the work, not with intro animation.
- Each project has a case-study page (`/projetos/<slug>`, `/<en|es|zh|ja>/projects/<slug>`) with real screenshots.
- Content is single-sourced in `lib/profile.ts`, `lib/translations.ts` and `lib/case-studies/` and also published as
  markdown and llms.txt (Portuguese and English). Spanish, Chinese and Japanese are translations of the English text:
  interface messages in `lib/messages/`, content in `lib/content/` (built by `scripts/i18n-extract.ts`). They were
  machine-translated on 2026-12-09 (updated 2026-12-10) and not yet reviewed by native speakers.

## Capabilities and Constraints

- Next.js 16 (App Router, static), GSAP and Lenis motion. The home page shows each product in a small animated scene
  (`components/stageshow`, `components/home/scenes`) and keeps the art grid that the scroll blows up into the logo,
  now before the contact panel (`components/portfolio/bento-gallery.tsx`); the WebGL hero background and the in-place
  language swap were removed with the redesign of 2026-12-09.
- One light theme only (the dark theme was removed on 2026-11-01).
- Motion is part of the identity: optimize animations before removing them, and ask before removing one.
- The loading screen (`components/portfolio/page-loader.tsx`) and the art grid stay, with the look they have: they are
  optimized, not removed or restyled. The grid sticks with CSS (`.bento-pin` in `app/globals.css`) and sets up its
  scroll animation only after the loader is gone, so the loader has the main thread to itself.
- The home page is short on words: one title per section, no ledes, no labels over lists, one line and three numbers
  per product, one line per role. The details live on the project pages. A button carries one icon at most.
- The hero shows desktop captures only, on a curved reel (`components/home/reel.tsx`, `.reel` in `app/globals.css`):
  no panel behind it and no device mockups, square corners, a small gap, web proportion, the sides fading into the
  page. A drag turns it and a throw keeps the hand's speed.
- Respect `prefers-reduced-motion` and the site's own pause button.

## Brand Commitments

- Name and marks: Enzo Yoshida, Ewzxyh Labs, the EHY logo.
- One look on every page since 2026-12-09 (the home, the project pages, the 404), taken from the product sites
  (casepay.com.br, lotohub.com.br, the Case site): Onest, a white page, rounded panels in each product's colour, soft
  stacked shadows. Only the loader and the art grid keep AT Amiga, JetBrains Mono and square corners.
- Stone palette with one orange marker square.
- Company and school logos keep their own colours (never recoloured), are cut to the artwork so they all fit one box
  with the same margin, and sit on a tile washed in the brand's colour (`logoBg` in `lib/profile.ts`), never on white.
- Icons: Solar only, all through `components/ui/icons.ts`. Linear is the default (controls, anything beside text);
  Bold marks a state that is on or done; Bold Duotone is for one icon that is the subject of a tile. Brand marks
  (WhatsApp, LinkedIn, GitHub, X, Instagram) are drawn to the Solar Linear grid in `components/ui/brand-icons.tsx`.
- Voice: plain and factual in every language; no hype, no invented numbers.

## Evidence on Hand

- Live products and their captures in `public/projects/<slug>/`.
- Numbers printed on the products themselves (prices, limits, counts) and, on the home page only, counts taken from
  the products' repositories (test files, migrations, commits, scheduled jobs), shown with the month they were counted.
- Absent: client testimonials, revenue figures, traffic data. Do not invent them.

## Product Principles

1. Show the product: real captures or a faithful product demonstration, never generic visuals.
2. Proof before claims: projects come right after the introduction.
3. Two doors, equal weight: talk about a project, or review the profile.
4. Every animation earns its cost on a phone.

## Accessibility & Inclusion

WCAG 2.2 AA: visible focus, 44px touch targets, reduced motion honored, real alt text, content in five languages with the right
`lang`.
