import Link from 'next/link'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'quiet'

/**
 * A link styled as a button (T21). Navigation only: an action that does not
 * change the page is a <button>, never this. 44px minimum target.
 */
export function ButtonLink({
  href,
  variant = 'primary',
  className = '',
  children,
}: {
  href: string
  variant?: Variant
  className?: string
  children: ReactNode
}) {
  return (
    <Link href={href} className={`mg-button mg-button--${variant} ${className}`.trim()}>
      {children}
    </Link>
  )
}
