import Link from 'next/link'

import { Container } from '@/components/ui/Container'
import { Wordmark } from '@/components/ui/Wordmark'
import type { SocialLink } from '@/lib/contact'
import type { SiteNavigation } from '@/lib/navigation'

import { DesktopNav } from './DesktopNav'
import { HeaderScrollState } from './HeaderScrollState'
import { MobileMenu } from './MobileMenu'

/**
 * Site header (T23): sticky bar with the wordmark at the start, the desktop
 * navigation, and the "למסע הקרוב" CTA at the end. Below the desktop
 * breakpoint the navigation moves into MobileMenu; the CTA stays in the bar.
 * Published pages only; nothing renders for empty groups or a missing CTA.
 */
export function SiteHeader({ nav, socials }: { nav: SiteNavigation; socials: SocialLink[] }) {
  return (
    <header className="mg-header" data-site-header>
      <Container className="mg-header__bar">
        {nav.home ? (
          <Link href={nav.home.href} className="mg-header__brand">
            <Wordmark />
            <span className="visually-hidden"> – לעמוד הבית</span>
          </Link>
        ) : (
          <span className="mg-header__brand">
            <Wordmark />
          </span>
        )}
        <DesktopNav entries={nav.header} />
        <div className="mg-header__actions">
          {nav.cta ? (
            <Link href={nav.cta.href} className="mg-button mg-button--primary mg-header__cta">
              {nav.cta.label}
            </Link>
          ) : null}
          <MobileMenu entries={nav.mobile} cta={nav.cta} socials={socials} />
        </div>
      </Container>
      <HeaderScrollState />
    </header>
  )
}
