// JSON-LD for the home pages (one per language): one linked @graph (WebSite, ProfilePage, Person, Organization, images).
//
// Everything stated here is also visible on the page (name, role, services, links), which is what Google asks of
// structured data. The graph also gives AI answer engines an unambiguous entity: who Enzo is, what Ewzxyh Labs
// sells, and which profiles belong to the same person. Property placement follows schema.org: worksFor belongs to
// the Person, founder to the Organization, and inLanguage only to the creative works (WebSite, ProfilePage).

import { getShareImages } from "./share-images"
import {
  brandName,
  contactEmail,
  type DocLocale,
  handle,
  htmlLangs,
  locales,
  pageDescription,
  pageTitle,
  pageUrl,
  personName,
  type SiteLocale,
  siteLastModified,
  siteName,
  siteUrl,
  socialProfiles,
} from "./site"
import { docCopy, translations } from "./translations"

const ids = {
  website: `${siteUrl}/#website`,
  person: `${siteUrl}/#person`,
  organization: `${siteUrl}/#organization`,
  portrait: `${siteUrl}/#portrait`,
  shareImage: `${siteUrl}/#share-image`,
}

// Only the person's own profiles. LinkedIn /in/ and Instagram belong to Enzo, so the studio does not claim them.
const personProfiles = Object.values(socialProfiles)

const knowsAbout = [
  "AI engineering",
  "AI agents",
  "Model Context Protocol (MCP)",
  "LLM evaluation",
  "Product engineering",
  "Forward deployed engineering",
  "MVP development",
  "SaaS",
  "Next.js",
  "React",
  "TypeScript",
  "Go",
  "Laravel",
  "PHP",
  "REST APIs",
  "PostgreSQL",
  "MySQL",
  "Supabase",
  "PIX payments",
  "Stripe",
  "Payment gateways",
  "CRM",
  "WhatsApp Business API",
  "WhatsApp automation",
  "OpenAPI",
  "Workflow automation",
  "Dashboards and integrations",
  "GSAP",
  "WebGL",
]

// The repository's first commit; the page has existed since then.
const dateCreated = "2026-01-22T00:00:00-03:00"
const dateModified = `${siteLastModified}T00:00:00-03:00`

export function getProfileJsonLd(locale: SiteLocale) {
  const share = getShareImages(locale).og
  const copy = translations[locale]
  // The studio's services are written in Portuguese and English only.
  const studio = docCopy[locale as DocLocale] ?? docCopy["en-US"]
  const description = pageDescription(locale)
  const profilePageId = `${pageUrl(locale)}#profile-page`

  const services = [
    { name: studio["services.products"], description: studio["services.products.desc"] },
    { name: studio["services.systems"], description: studio["services.systems.desc"] },
    { name: studio["services.automation"], description: studio["services.automation.desc"] },
  ]

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: `${siteUrl}/`,
        name: siteName,
        alternateName: [brandName, "ewzxyh.com"],
        inLanguage: locales.map((code) => htmlLangs[code]),
        publisher: { "@id": ids.person },
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: pageUrl(locale),
        name: pageTitle(locale),
        description,
        inLanguage: htmlLangs[locale],
        isPartOf: { "@id": ids.website },
        about: { "@id": ids.person },
        mainEntity: { "@id": ids.person },
        primaryImageOfPage: { "@id": ids.portrait },
        image: { "@id": ids.shareImage },
        dateCreated,
        dateModified,
      },
      {
        "@type": "Person",
        "@id": ids.person,
        name: personName,
        givenName: "Enzo",
        additionalName: "Hideki",
        familyName: "Yoshida",
        alternateName: [siteName, handle],
        url: `${siteUrl}/`,
        mainEntityOfPage: { "@id": profilePageId },
        image: { "@id": ids.portrait },
        email: contactEmail,
        jobTitle: ["AI Engineer", "Product Engineer", "Forward Deployed Engineer"],
        description,
        worksFor: { "@id": ids.organization },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Pontifícia Universidade Católica de Goiás", alternateName: "PUC Goiás" },
        knowsLanguage: ["pt-BR", "en-US"],
        knowsAbout,
        sameAs: personProfiles,
      },
      {
        "@type": "Organization",
        "@id": ids.organization,
        name: brandName,
        url: `${siteUrl}/`,
        description: studio["services.description"],
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/favicon/android-chrome-512x512.png`,
          width: 512,
          height: 512,
        },
        founder: { "@id": ids.person },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: contactEmail,
          availableLanguage: ["Portuguese", "English"],
        },
        knowsAbout,
        makesOffer: services.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.name, description: service.description, provider: { "@id": ids.organization } },
        })),
      },
      {
        "@type": "ImageObject",
        "@id": ids.portrait,
        url: `${siteUrl}/hero/enzo-yoshida-portrait.webp`,
        contentUrl: `${siteUrl}/hero/enzo-yoshida-portrait.webp`,
        width: 1086,
        height: 1448,
        caption: copy["hero.imageAlt"],
      },
      {
        "@type": "ImageObject",
        "@id": ids.shareImage,
        url: share.url,
        contentUrl: share.url,
        width: share.width,
        height: share.height,
        caption: share.alt,
      },
    ],
  }
}
