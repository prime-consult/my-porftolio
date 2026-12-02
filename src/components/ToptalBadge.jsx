import "../styles/ToptalBadge.css";

const TOPTAL_PROFILE_URL =
  "https://www.toptal.com/developers/resume/william-hein#WaovPQ";

function ToptalMark({ className }) {
  // Angular twin-T emblem (Toptal brand mark), rendered inline for offline/CSS isolation.
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      role="img"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="currentColor"
        d="M20.227 10.117L12 18.344l-8.227-8.227L6.873 6.99 12 12.117l5.127-5.127 3.1 3.127zM0 5.873l2.873-2.873L12 11.127l9.127-9.127L24 5.873 12 17.873 0 5.873z"
      />
    </svg>
  );
}

function StarGraphic() {
  return (
    <svg
      className="toptal-badge__star"
      viewBox="0 0 64 64"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="toptalBadgeStar" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#B8D4FF" />
        </linearGradient>
      </defs>
      <path
        fill="url(#toptalBadgeStar)"
        d="M32 6l6.4 14.8L54 23l-11 9.6L46.8 52 32 42.8 17.2 52 21 32.6 10 23l15.6-2.2L32 6z"
      />
    </svg>
  );
}

/**
 * Toptal Top 3% Talent badge with isolated styles.
 * Design: blue hexagon, star, heading, vetted-by mark, Hire me CTA.
 */
export default function ToptalBadge({ className = "" }) {
  return (
    <aside
      className={`toptal-badge ${className}`.trim()}
      aria-label="Toptal Top 3% Talent badge"
    >
      <div className="toptal-badge__hex" aria-hidden="true" />
      <div className="toptal-badge__inner">
        <StarGraphic />
        <p className="toptal-badge__heading">TOP 3% TALENT</p>
        <div className="toptal-badge__vetted">
          <span className="toptal-badge__vetted-label">Vetted by</span>
          <span className="toptal-badge__brand">
            <ToptalMark className="toptal-badge__mark" />
            Toptal
          </span>
        </div>
        <a
          className="toptal-badge__cta"
          href={TOPTAL_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Hire me
        </a>
      </div>
    </aside>
  );
}

export { TOPTAL_PROFILE_URL };
