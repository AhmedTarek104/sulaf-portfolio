import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import '../styles/ProjectModal.css'

export default function ProjectModal({ project, onClose }) {
  const { tag, title, modal } = project

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <motion.div
      className="modal-overlay"
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
      onClick={onClose}
    >
      <div className="modal-panel" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <X size={18} strokeWidth={2} color="white" />
        </button>

        <span className="modal-tag">{tag}</span>
        <h2 className="modal-title">{title}</h2>

        {/* Project image (Chanel, Tyler) */}
        {modal.image && (
          <img
            src={modal.image}
            alt={modal.imageAlt}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              borderRadius: '12px',
              marginBottom: '40px',
            }}
          />
        )}

        {/* Brand story (Studio Yafa) */}
        {modal.brandStory && (
          <p className="modal-brand-story">{modal.brandStory}</p>
        )}

        {/* Colour palette (Studio Yafa) */}
        {modal.palette && (
          <div className="modal-section">
            <h4 className="modal-section-label">COLOUR PALETTE</h4>
            <div className="modal-palette">
              {modal.palette.map(({ color, label }) => (
                <div key={label} className="modal-swatch-item">
                  <div className="modal-swatch" style={{ background: color }} />
                  <span className="modal-swatch-label">{label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Typography specimens (Studio Yafa) */}
        {modal.typography && (
          <div className="modal-section">
            <h4 className="modal-section-label">TYPOGRAPHY</h4>
            <div className="modal-type-samples">
              {modal.typography.map(({ name, role, specimen, variant }) => (
                <div key={name} className="modal-type-sample">
                  <div className="modal-type-meta">
                    <span className="modal-type-name">{name}</span>
                    <span className="modal-type-role">{role}</span>
                  </div>
                  <p className={`modal-type-specimen modal-type-specimen--${variant}`}>
                    {specimen}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Case study paragraphs */}
        {modal.body?.length > 0 && (
          <div className="modal-section">
            <h4 className="modal-section-label">CASE STUDY</h4>
            {modal.body.map((para, i) => (
              <p key={i} className="modal-body">{para}</p>
            ))}
          </div>
        )}

        {/* Pull quote (Studio Yafa) */}
        {modal.quote && (
          <blockquote className="modal-quote">"{modal.quote}"</blockquote>
        )}

        {/* PDF links */}
        {modal.links?.length > 0 && (
          <div className="modal-links">
            {modal.links.map(({ label, href, scheme }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`modal-link-btn modal-link-btn--${scheme}`}
              >
                {label}
              </a>
            ))}
          </div>
        )}

        {/* "Also" section (Personal Collage → Vision Board) */}
        {modal.also?.length > 0 && (
          <div className="modal-also">
            <span className="modal-also-label">Also</span>
            <div className="modal-links">
              {modal.also.map(({ label, href, scheme }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`modal-link-btn modal-link-btn--${scheme}`}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}
