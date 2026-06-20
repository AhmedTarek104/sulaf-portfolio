import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import ProjectModal from '../components/ProjectModal'
import chanelImg from '../assets/images/chanel.jpg'
import tylerImg from '../assets/images/tyler.jpg'
import '../styles/Projects.css'

const PROJECTS = [
  {
    id: 'studio-yafa',
    tag: 'BRAND IDENTITY · STRATEGY · DESIGN',
    title: 'Studio Yafa',
    description:
      'A complete brand built around Palestinian identity. Tatreez embroidery patterns, Yafa oranges, and a timeless design system that carries culture into everyday life.',
    tagline: 'Rooted in Every Stitch',
    featured: true,
    modal: {
      brandStory:
        "Since I was young, I have always been drawn to Palestinian embroidery — the way each stitch tells a story, the way a pattern can carry the name of a village that no longer exists. Studio Yafa began as an attempt to bring that feeling into everyday life: a brand that doesn't just reference Palestinian identity, but lives inside it.",
      palette: [
        { color: '#195c2f', label: 'Deep Forest Green' },
        { color: '#e99927', label: 'Golden Orange' },
        { color: '#f9f7e9', label: 'Vanilla' },
      ],
      typography: [
        { name: 'Ara Hamah 1964', role: 'Display · Arabic Script',  specimen: 'روح في كل غرزة',       variant: 'display-italic' },
        { name: 'Montserrat',     role: 'Body · Latin Sans',         specimen: 'Carry Culture Forward', variant: 'body-bold'      },
        { name: 'MRT_Faraz Bold', role: 'Accent · Bold Display',     specimen: 'STUDIO YAFA',           variant: 'mono'           },
      ],
      body: [
        'The brand is built around tatreez — traditional Palestinian cross-stitch — and the orange groves of Yafa, a city synonymous with Palestinian memory and resilience.',
        'Every element of the design system, from the colour palette to the typeface selection, was chosen to feel both timeless and deeply rooted in the culture it represents.',
      ],
      quote: 'A piece you wear becomes a story you carry.',
      links: [
        { label: 'View Branding Kit →',    href: '/branding%20kit.pdf',            scheme: 'green' },
        { label: 'View Trifold Brochure →', href: '/Trifold%20Brochure%20Final.pdf', scheme: 'green' },
      ],
    },
  },
  {
    id: 'chanel',
    tag: 'ADVERTISING DESIGN · LUXURY BRANDING',
    title: 'Chanel Fall/Winter 2026',
    description:
      'A luxury fashion campaign poster exploring typography hierarchy, premium aesthetics, and the language of timeless elegance.',
    detail: 'CAMPAIGN POSTER · 2025',
    modal: {
      image:    chanelImg,
      imageAlt: 'Chanel Fall/Winter 2026 Campaign Poster',
      body: [
        'The composition is structured around the principle that in luxury advertising, restraint is the loudest statement. A Parisian architectural backdrop anchors the scene — the kind of stone and shadow that communicates heritage without needing to say it.',
        'The product is treated not as merchandise but as sculpture. Lighting, negative space, and typographic hierarchy do the work of a thousand words. The campaign poster explores how much can be communicated through what is held back.',
        'Typography choices reference classic Chanel house codes — the interplay between serif and sans, large and whispered — to create a visual rhythm that feels both editorial and iconic.',
      ],
    },
  },
  {
    id: 'tyler',
    tag: 'CREATIVE POSTER · COLLAGE DESIGN',
    title: 'Tyler, The Creator',
    description:
      "An expressive collage poster capturing Tyler's artistic world through sunflowers, monarch butterflies, and layered bold typography.",
    detail: 'POSTER DESIGN · 2025',
    modal: {
      image:    tylerImg,
      imageAlt: 'Tyler, The Creator Poster',
      body: [
        "Tyler's creative universe is a contradiction that works — loud and meticulous, maximalist and precise. The poster starts from that tension: layers that should feel chaotic but resolve into something cohesive.",
        'Sunflowers and monarch butterflies are recurring symbols in his aesthetic, representing the transformation from Igor-era introspection to the sunlit world of CALL ME IF YOU GET LOST. They anchor the composition visually and conceptually.',
        'Typography is treated as a graphic element — not just text but texture. Bold letterforms are layered, rotated, and cut across the image plane, echoing the way Tyler uses sound: rhythm as structure, noise as melody.',
      ],
    },
  },
  {
    id: 'collage',
    tag: 'EXPERIMENTAL · SELF-EXPRESSION',
    title: 'Personal Collage Series',
    description:
      'A collage series exploring identity through layered imagery — newspapers, Palestinian references, childhood memories, and the bold question: Are you ready?',
    detail: 'COLLAGE ART · 2025',
    modal: {
      body: [
        'This series began as a private exercise and became something larger. The question "Are you ready?" started as a dare to myself — a challenge to commit fully to a creative identity while everything else felt uncertain.',
        'Palestinian newspapers, old photographs, embroidery fragments, and hand-drawn elements create a layered visual language that refuses to separate the personal from the political. Identity, for me, has never been separable from place.',
        'Each piece in the series is a different kind of answer to the same question. Some are defiant. Some are afraid. All of them are honest.',
      ],
      links: [
        { label: 'View Full Collage →', href: '/Personal%20collage.pdf', scheme: 'gold' },
      ],
      also: [
        { label: 'View Vision Board →', href: '/Vision%20board%20.pdf', scheme: 'gold' },
      ],
    },
  },
]

const SWATCHES = [
  { bg: '#195c2f', border: '3px solid white',                 label: 'Deep Forest Green' },
  { bg: '#e99927', border: 'none',                            label: 'Golden Orange'     },
  { bg: '#f9f7e9', border: '3px solid rgba(255,255,255,0.4)', label: 'Vanilla'           },
]

export default function Projects() {
  const [active, setActive] = useState(null)

  const open  = project => setActive(project)
  const close = ()      => setActive(null)

  return (
    <section className="projects" id="work">
      <div className="projects-inner">

        <div className="projects-header reveal">
          <span className="projects-eyebrow">SELECTED WORK</span>
          <h2 className="projects-heading">Projects</h2>
        </div>

        <div className="projects-grid">

          {/* ── Card 1: Studio Yafa (featured, full width) ── */}
          <div
            className="project-card card-featured reveal"
            data-delay="0.1s"
            onClick={() => open(PROJECTS[0])}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && open(PROJECTS[0])}
          >
            <div className="card-featured-inner">
              <div className="card-featured-text">
                <span className="card-tag card-tag--orange">{PROJECTS[0].tag}</span>
                <h3 className="card-title card-title--lg">{PROJECTS[0].title}</h3>
                <p className="card-desc card-desc--lg">{PROJECTS[0].description}</p>
                <p className="card-tagline">{PROJECTS[0].tagline}</p>
              </div>
              <div className="card-swatches">
                {SWATCHES.map(({ bg, border, label }) => (
                  <div key={label} className="swatch-item">
                    <div className="swatch-circle" style={{ background: bg, border }} />
                    <span className="swatch-label">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Card 2: Chanel ── */}
          <div
            className="project-card card-chanel reveal"
            data-delay="0.15s"
            style={{ background: '#1A1A1A' }}
            onClick={() => open(PROJECTS[1])}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && open(PROJECTS[1])}
          >
            <span className="card-tag card-tag--gold">{PROJECTS[1].tag}</span>
            <h3 className="card-title">{PROJECTS[1].title}</h3>
            <p className="card-desc">{PROJECTS[1].description}</p>
            <span className="card-detail card-detail--gold">{PROJECTS[1].detail}</span>
          </div>

          {/* ── Card 3: Tyler ── */}
          <div
            className="project-card card-tyler reveal"
            data-delay="0.2s"
            style={{ background: 'linear-gradient(135deg, #87CEEB 0%, #98D4A3 40%, #FFD700 100%)' }}
            onClick={() => open(PROJECTS[2])}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && open(PROJECTS[2])}
          >
            <span className="card-tag card-tag--dark">{PROJECTS[2].tag}</span>
            <h3 className="card-title card-title--dark">{PROJECTS[2].title}</h3>
            <p className="card-desc">{PROJECTS[2].description}</p>
            <span className="card-detail card-detail--dark">{PROJECTS[2].detail}</span>
          </div>

          {/* ── Card 4: Personal Collage ── */}
          <div
            className="project-card card-collage reveal"
            data-delay="0.25s"
            onClick={() => open(PROJECTS[3])}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && open(PROJECTS[3])}
          >
            <span className="card-tag card-tag--warm">{PROJECTS[3].tag}</span>
            <h3 className="card-title card-title--ink">{PROJECTS[3].title}</h3>
            <p className="card-desc">{PROJECTS[3].description}</p>
            <span className="card-detail card-detail--warm">{PROJECTS[3].detail}</span>
          </div>

        </div>
      </div>

      <AnimatePresence>
        {active && (
          <ProjectModal key={active.id} project={active} onClose={close} />
        )}
      </AnimatePresence>
    </section>
  )
}
