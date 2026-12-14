import type { Locale } from "./i18n"

type Localized = Record<Locale, string>

export type Project = {
  slug: string
  title: Localized
  summary: Localized
  year: string
  tags: Localized[]
  // Without an image, cards and case studies show a neutral placeholder. Put files in /public/projects/<slug>/.
  // The case study header uses `cover` when set, so the card and the header can show different pictures.
  image?: string
  cover?: string
  // The picture on the Home and Work cards, when it differs from `image` (device mockups).
  card?: string
  // The tint behind the card picture, matching the mockup's own background.
  cardBg?: string
  // An animated tile built in code (components/project-motion.tsx), shown instead of the picture on the card,
  // and as the case study cover when the project has no `cover`.
  motion?: "service" | "ops" | "innohub"
  // Which version of the animated tile the Home and Work card shows: the UI loop (default) or the wordmark.
  cardMotion?: "tile" | "cover"
  imageAlt?: Localized
  video?: string
  // Kept at its own address but left out of the Home and Work grids and the case-study arrows.
  hidden?: boolean
}

export const projects: Project[] = [
  {
    // A leading Spanish bank's digital expansion; the brand is never named. Content still to come from Tari.
    slug: "digital-banking",
    title: { en: "Digital Banking", es: "Banca digital" },
    summary: {
      en: "Taking a digital bank into new European markets.",
      es: "Llevar un banco digital a nuevos mercados europeos.",
    },
    year: "2026",
    tags: [
      { en: "Experience Design", es: "Diseño de experiencia" },
      { en: "Product Design", es: "Diseño de producto" },
      { en: "International Expansion", es: "Expansión internacional" },
    ],
  },
  {
    slug: "innohub",
    title: { en: "Innohub", es: "Innohub" },
    summary: {
      en: "Igniting innovation participation.",
      es: "Impulsar la participación en la innovación.",
    },
    year: "2026",
    tags: [
      { en: "Experience Design", es: "Diseño de experiencia" },
      { en: "Innovation Strategy", es: "Estrategia de innovación" },
      { en: "Design Research", es: "Design research" },
    ],
    image: "/projects/innohub/card-logo.png",
    motion: "innohub",
    cover: "/projects/innohub/cover-collage.jpg",
    imageAlt: {
      en: "The Innohub platform: cards inviting employees to share ideas with impact, on a blue background",
      es: "La plataforma Innohub: tarjetas que invitan a los empleados a compartir ideas con impacto, sobre fondo azul",
    },
  },
  {
    slug: "fleet-connect",
    title: { en: "Fleet Connect", es: "Fleet Connect" },
    summary: {
      en: "Turning 100+ indicators into a savings-first dashboard.",
      es: "Convertir más de 100 indicadores en un dashboard que prioriza el ahorro.",
    },
    year: "2026",
    tags: [
      { en: "Product Design", es: "Diseño de producto" },
      { en: "Data Visualisation", es: "Visualización de datos" },
      { en: "Mobility", es: "Movilidad" },
    ],
    image: "/projects/fleet-connect/card.jpg",
    cover: "/projects/fleet-connect/cover-dashboard-2x.jpg",
    imageAlt: {
      en: "The Fleet Connect dashboard, with cost savings and emissions cards, over a road through a forest",
      es: "El dashboard de Fleet Connect, con las tarjetas de ahorro de costes y de emisiones, sobre una carretera entre bosques",
    },
  },
  {
    slug: "service-experience-design",
    title: { en: "Service & Experience Design", es: "Diseño de servicios y experiencia" },
    summary: {
      en: "Clarifying and aligning services across a growing organisation.",
      es: "Aclarar y alinear servicios en una organización en crecimiento.",
    },
    year: "2025",
    tags: [
      { en: "Service Design", es: "Diseño de servicios" },
      { en: "Strategy", es: "Estrategia" },
    ],
    motion: "service",
    cardMotion: "cover",
  },
  {
    slug: "design-ops-strategy",
    title: { en: "Design Ops & Strategy", es: "Design Ops y estrategia" },
    summary: {
      en: "Bringing structure to work under pressure.",
      es: "Dar estructura al trabajo bajo presión.",
    },
    year: "2025",
    tags: [
      { en: "Design Ops", es: "Design Ops" },
      { en: "Strategy", es: "Estrategia" },
    ],
    motion: "ops",
    // Off the main grid for now: the page stays at /work/design-ops-strategy and its pictures live in Explorations.
    hidden: true,
  },
]

// The projects shown on Home and Work, in order: Digital Banking, Innohub, Fleet Connect, Service Design.
export const listedProjects = projects.filter((project) => !project.hidden)

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
