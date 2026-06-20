import '../styles/KeffiyehDivider.css'

export default function KeffiyehDivider() {
  return (
    <div className="keffiyeh-divider" aria-hidden="true" role="presentation">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="8"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/*
            Classic diamond chain pattern inspired by keffiyeh border weave.
            Two interlocking diamonds per 16×8 tile create a continuous
            black-on-cream geometric strip.
          */}
          <pattern
            id="keffiyeh-pattern"
            x="0" y="0"
            width="16" height="8"
            patternUnits="userSpaceOnUse"
          >
            <rect width="16" height="8" fill="#F4F0E8" />
            {/* Left diamond */}
            <polygon points="0,4 4,0 8,4 4,8" fill="#1A1A1A" />
            {/* Right diamond */}
            <polygon points="8,4 12,0 16,4 12,8" fill="#1A1A1A" />
          </pattern>
        </defs>
        <rect width="100%" height="8" fill="url(#keffiyeh-pattern)" />
      </svg>
    </div>
  )
}
