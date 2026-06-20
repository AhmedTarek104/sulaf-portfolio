import { useRef, useEffect, useState } from 'react'
import '../styles/Skills.css'

const COLUMNS = [
  {
    title: 'Creative Skills',
    tags: [
      'Advertising',
      'Branding',
      'Marketing Strategy',
      'Storytelling',
      'Campaign Development',
      'Creative Research',
      'Content Creation',
      'Visual Communication',
      'Presentation Design',
    ],
  },
  {
    title: 'Tools',
    tags: [
      'Canva',
      'Adobe Creative Suite',
      'Microsoft Office',
      'Google Workspace',
    ],
  },
  {
    title: 'Languages',
    tags: [
      'Arabic — Native',
      'English — Fluent',
      'Turkish — Intermediate',
      'French — Advanced',
    ],
  },
]

export default function Skills() {
  const [tagsVisible, setTagsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTagsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="skills" id="skills" ref={sectionRef}>
      <div className="skills-inner">
        <div className="skills-header reveal">
          <span className="skills-eyebrow">SKILLS &amp; EXPERTISE</span>
          <h2 className="skills-heading">What I Bring</h2>
        </div>

        <div className="skills-grid">
          {COLUMNS.map(({ title, tags }) => (
            <div key={title}>
              <p className="skills-col-title">{title}</p>
              <div className="skills-tags">
                {tags.map((tag, i) => (
                  <span
                    key={tag}
                    className={`skill-tag${tagsVisible ? ' visible' : ''}`}
                    style={{ animationDelay: tagsVisible ? `${i * 0.07}s` : '0s' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
