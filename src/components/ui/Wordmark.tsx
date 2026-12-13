/**
 * Text wordmark used until the official logo file arrives (OPEN-DECISIONS #6).
 * The gold diamond echoes the diamond in the Margaliot logo; it is decoration
 * only. The tagline is the logo's own text.
 */
export function Wordmark({ tone = 'default' }: { tone?: 'default' | 'inverse' }) {
  return (
    <span className={`mg-wordmark mg-wordmark--${tone}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="mg-wordmark__mark">
        <path d="M12 2.5 21.5 12 12 21.5 2.5 12z" fill="none" stroke="currentColor" strokeWidth={1.5} />
        <path d="M12 7.5 16.5 12 12 16.5 7.5 12z" fill="currentColor" />
      </svg>
      <span className="mg-wordmark__text">
        <span className="mg-wordmark__name">מרגליות</span>
        <span className="mg-wordmark__tagline">קהילה שהיא בית</span>
      </span>
    </span>
  )
}
