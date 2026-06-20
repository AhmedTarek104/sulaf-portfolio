import '../styles/FunFacts.css'

const FACTS = [
  { emoji: '🇵🇸', text: 'Palestinian' },
  { emoji: '🌍', text: 'Lived in UAE, Gaza, and Egypt' },
  { emoji: '🗣️', text: 'Passionate about languages and communication' },
  { emoji: '💡', text: 'Loves brainstorming and collaborative work' },
  { emoji: '📢', text: 'Obsessed with creative campaigns' },
  { emoji: '✨', text: 'Always collecting inspiration from everyday life' },
]

export default function FunFacts() {
  return (
    <section className="funfacts" id="facts">
      <div className="funfacts-inner">
        <div className="funfacts-header reveal">
          <span className="funfacts-eyebrow">BEYOND THE BRIEF</span>
          <h2 className="funfacts-heading">A Few Things About Me</h2>
        </div>

        <div className="funfacts-grid">
          {FACTS.map(({ emoji, text }, i) => (
            <div
              key={text}
              className="fact-card reveal"
              data-delay={`${0.08 + i * 0.06}s`}
            >
              <span className="fact-emoji" role="img" aria-hidden="true">{emoji}</span>
              <p className="fact-text">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
