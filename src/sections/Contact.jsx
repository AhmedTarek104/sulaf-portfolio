import '../styles/Contact.css'

const CONTACTS = [
  {
    icon: '✉',
    label: 'Email',
    value: 'sulaf.watfa@aucegypt.edu',
    href: 'mailto:sulaf.watfa@aucegypt.edu',
  },
  {
    icon: '📱',
    label: 'Phone',
    value: '010 9844 9535',
    href: 'tel:+201098449535',
  },
  {
    icon: 'in',
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: 'http://www.linkedin.com/in/sulaf-abuwatfa-b47b18386',
    external: true,
  },
]

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <span className="contact-eyebrow reveal">GET IN TOUCH</span>
        <h2 className="contact-heading reveal" data-delay="0.05s">Let's Work Together</h2>
        <p className="contact-sub reveal" data-delay="0.1s">
          Open to internships, creative collaborations, and conversations.
        </p>

        <div className="contact-list">
          {CONTACTS.map(({ icon, label, value, href, external }, i) => (
            <a
              key={label}
              className="contact-row reveal"
              data-delay={`${0.15 + i * 0.1}s`}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className="contact-label">
                <span className="contact-icon">{icon}</span>
                {label}
              </span>
              <span className="contact-value">
                {value}
                <span className="contact-arrow">↗</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
