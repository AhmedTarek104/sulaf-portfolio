import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import '../styles/Navbar.css'

const NAV_LINKS = [
  { label: 'Work',        href: '#work'    },
  { label: 'About',       href: '#about'   },
  { label: 'Studio Yafa', href: '#studio'  },
  { label: 'Contact',     href: '#contact' },
]

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      scrollTo(href.slice(1))
    }
  }

  const close = () => setMenuOpen(false)

  const handleMobileClick = (e, href) => {
    close()
    handleClick(e, href)
  }

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} aria-label="Primary navigation">
        <div className="navbar-inner">
          <a
            href="#"
            className="monogram"
            aria-label="Sulaf Abuwatfa — home"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          >
            SA
          </a>

          <ul className="nav-links" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a href={href} onClick={(e) => handleClick(e, href)}>{label}</a>
              </li>
            ))}
          </ul>

          <button
            className="hamburger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-overlay" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button className="mobile-close" onClick={close} aria-label="Close navigation menu">
            <X size={22} strokeWidth={1.5} />
          </button>

          <ul className="mobile-nav-links" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a href={href} onClick={(e) => handleMobileClick(e, href)}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
