import { useState, useEffect } from 'react'
import { RefreshCw } from 'lucide-react'
import '../styles/Hero.css'

const MARQUEE_TEXT =
  'Advertising · Branding · Storytelling · Palestinian Identity · Creative Strategy · Visual Communication · Campaign Development ·    '

const PROMPTS = [
  'What if a brand had a scent?',
  'Design a campaign for silence.',
  'What does nostalgia taste like?',
  "Sell something that doesn't exist yet.",
  'Make grief feel beautiful.',
  'What would Palestine sound like as a brand?',
  "Design for someone who can't see your work.",
  'Turn a memory into a headline.',
  "What's the emotion behind the purchase?",
  "If culture was a product, what's its USP?",
]

function getNextIdx(current) {
  let next
  do {
    next = Math.floor(Math.random() * PROMPTS.length)
  } while (next === current && PROMPTS.length > 1)
  return next
}

function CreativeRoulette() {
  const [idx,     setIdx]     = useState(0)
  const [fading,  setFading]  = useState(false)
  const [angle,   setAngle]   = useState(0)

  const spin = () => {
    if (fading) return
    setFading(true)
    setAngle(a => a + 360)
    setTimeout(() => {
      setIdx(prev => getNextIdx(prev))
      setFading(false)
    }, 160)
  }

  return (
    <div className="roulette-card">
      <p className="roulette-label">CREATIVE ROULETTE</p>

      <div className="roulette-display">
        <p className={`roulette-prompt${fading ? ' fading' : ''}`}>
          {PROMPTS[idx]}
        </p>
      </div>

      <button className="roulette-btn" onClick={spin} aria-label="Spin for a new prompt">
        <span className="spin-icon" style={{ transform: `rotate(${angle}deg)` }}>
          <RefreshCw size={20} strokeWidth={2} />
        </span>
      </button>

      <p className="roulette-hint">Click to spark an idea</p>
    </div>
  )
}

function ScrollIndicator() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 100)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`scroll-indicator${hidden ? ' hidden' : ''}`} aria-hidden="true">
      <div className="scroll-indicator-line" />
      <span className="scroll-indicator-label">SCROLL</span>
    </div>
  )
}

export default function Hero() {
  const scrollTo = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="home">
      <div className="hero-inner">

        {/* ── Left: text ── */}
        <div className="hero-text">
          <p className="hero-eyebrow">IMC Student · AUC Cairo · Creative Thinker</p>

          <h1 className="hero-name">
            <span>Sulaf</span>
            <span>Abuwatfa</span>
          </h1>

          <p className="hero-body">
            Turning stories, cultures, and ideas into meaningful creative work.
          </p>

          <div className="hero-buttons">
            <a href="#work" className="btn btn-primary" onClick={scrollTo('work')}>
              View My Work
            </a>
            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                border: '1px solid var(--ink)',
                background: 'transparent',
                padding: '16px 32px',
                fontSize: '16px',
                fontFamily: 'var(--font-body)',
                fontWeight: '500',
                color: 'var(--ink)',
                textDecoration: 'none',
                cursor: 'pointer',
              }}
            >
              View Resume
            </a>
            <a href="#contact" className="btn btn-text" onClick={scrollTo('contact')}>
              Get in touch →
            </a>
          </div>
        </div>

        {/* ── Right: interactive card ── */}
        <div className="hero-right" aria-label="Creative Roulette interactive card">
          <CreativeRoulette />
        </div>

      </div>

      <ScrollIndicator />

      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          <span>{MARQUEE_TEXT}</span>
          <span>{MARQUEE_TEXT}</span>
        </div>
      </div>
    </section>
  )
}
