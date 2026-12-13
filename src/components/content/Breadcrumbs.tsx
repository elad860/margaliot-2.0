import Link from 'next/link'

import { Icon } from '@/components/ui/Icon'
import type { Crumb } from '@/lib/navigation'

/**
 * Breadcrumbs for second-level pages only (UX F9, T22). The separator is a
 * chevron that points along the reading direction (mirrored in RTL).
 */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  if (trail.length < 2) return null
  return (
    <nav aria-label="פירורי לחם" className="mg-breadcrumbs">
      <ol>
        {trail.map((crumb, index) => (
          <li key={`${crumb.label}-${index}`}>
            {index > 0 ? <Icon name="chevronStart" size="sm" mirror className="mg-breadcrumbs__sep" /> : null}
            {crumb.href ? (
              <Link href={crumb.href}>{crumb.label}</Link>
            ) : (
              <span aria-current="page">{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
