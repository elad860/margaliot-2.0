import Link from 'next/link'

import { Container } from '@/components/ui/Container'
import { getNavigation } from '@/lib/cms'
import type { SystemPageKey } from '@/config/site-map'

const WAYS_ON: SystemPageKey[] = ['home', 'nextTrip', 'contact']

/**
 * 404 inside the site layout (T36). Status 404 and noindex. Offers the home
 * page, the next trip and contact — only those that are published.
 */
export default async function NotFound() {
  const nav = await getNavigation()
  const links = [nav.home, ...nav.publishedTabs].filter(
    (link): link is NonNullable<typeof link> => link !== null && WAYS_ON.includes(link.key),
  )
  return (
    <Container className="mg-not-found">
      <h1 className="mg-page__title">הדף לא נמצא</h1>
      <p className="mg-page__lead">ייתכן שהכתובת השתנתה או שהעמוד עוד לא פורסם.</p>
      {links.length > 0 ? (
        <ul className="mg-not-found__links">
          {links.map((link) => (
            <li key={link.key}>
              <Link href={link.href} className="mg-button mg-button--secondary">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </Container>
  )
}
