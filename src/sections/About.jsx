import { useRef, useEffect } from 'react'
import '../styles/About.css'

const TIMELINE = [
  {
    place: 'UAE',
    desc: 'Where I first fell in love with big city energy and global brands',
  },
  {
    place: 'Gaza',
    desc: 'Where culture, identity, and resilience became part of my DNA',
  },
  {
    place: 'Egypt',
    desc: 'Where I discovered how powerful storytelling can be',
  },
  {
    place: 'AUC',
    desc: 'Where I am shaping all of it into a career',
  },
]

const R   = 9
const GAP = 96
const LINE_START  = R
const LINE_END    = R + (TIMELINE.length - 1) * GAP
const LINE_LENGTH = LINE_END - LINE_START
const SVG_W = R * 2
const SVG_H = LINE_END + R

export default function About() {
  const sectionRef = useRef(null)
  const lineRef    = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && lineRef.current) {
          lineRef.current.style.strokeDashoffset = '0'
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="about-inner">

        {/* ── Left column: text ── */}
        <div className="about-text">
          <span className="about-eyebrow reveal">ABOUT ME</span>

          <blockquote className="about-pullquote reveal" data-delay="0.1s">
            "Every place I lived taught me a different way to see people,
            stories, and communication."
          </blockquote>

          <p className="about-body reveal" data-delay="0.2s">
            I am Sulaf Abuwatfa — a Palestinian student at the American University
            in Cairo studying Integrated Marketing Communication. I grew up across
            three countries, each one shaping the way I see people, culture, and
            communication differently.
          </p>
          <p className="about-body reveal" data-delay="0.3s">
            I am drawn to advertising because it sits at the exact intersection of
            strategy, emotion, and creativity. For me, a good campaign is not just
            a message — it is a story that earns a place in someone's memory.
          </p>
        </div>

        {/* ── Right column: timeline + pills ── */}
        <div className="about-visual">

          <div className="timeline-wrapper reveal" data-delay="0.15s">
            <svg
              width={SVG_W}
              height={SVG_H}
              viewBox={`0 0 ${SVG_W} ${SVG_H}`}
              fill="none"
              aria-hidden="true"
              className="timeline-svg"
            >
              <line
                ref={lineRef}
                x1={R} y1={LINE_START}
                x2={R} y2={LINE_END}
                stroke="var(--gold)"
                strokeWidth="1.5"
                style={{
                  strokeDasharray: LINE_LENGTH,
                  strokeDashoffset: LINE_LENGTH,
                  transition: 'stroke-dashoffset 1.4s ease 0.15s',
                }}
              />
              {TIMELINE.map((_, i) => (
                <circle
                  key={i}
                  cx={R}
                  cy={LINE_START + i * GAP}
                  r={R}
                  fill="var(--green)"
                />
              ))}
            </svg>

            <div className="timeline-labels">
              {TIMELINE.map(({ place, desc }, i) => (
                <div
                  key={i}
                  className="timeline-stop"
                  style={{ height: i < TIMELINE.length - 1 ? `${GAP}px` : 'auto' }}
                >
                  <strong className="stop-place">{place}</strong>
                  <p className="stop-desc">{desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
