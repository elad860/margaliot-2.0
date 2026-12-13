/**
 * Inline icons (T21). Decorative by default (aria-hidden); the control that
 * holds an icon carries the accessible name. `mirror` flips directional icons
 * in RTL. Strokes use currentColor, so icons follow the text colour token.
 */
const PATHS = {
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  chevronDown: 'M6 9l6 6 6-6',
  chevronStart: 'M9 6l6 6-6 6',
  message:
    'M5 18.5V6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5H9.2L5 18.5zM9 9.5h6M9 12.5h4',
} as const

export type IconName = keyof typeof PATHS

export function Icon({
  name,
  size = 'md',
  mirror = false,
  className = '',
}: {
  name: IconName
  size?: 'sm' | 'md'
  mirror?: boolean
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`mg-icon mg-icon--${size} ${mirror ? 'mg-icon--mirror' : ''} ${className}`.trim()}
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
