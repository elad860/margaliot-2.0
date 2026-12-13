import Link from 'next/link'

import { Container } from '@/components/ui/Container'
import { Wordmark } from '@/components/ui/Wordmark'
import type { ContactDetails, SocialLink } from '@/lib/contact'
import type { NavLink, SiteNavigation } from '@/lib/navigation'

function LinkList({ links }: { links: NavLink[] }) {
  return (
    <ul className="mg-footer__links">
      {links.map((link) => (
        <li key={link.key}>
          <Link href={link.href}>{link.label}</Link>
        </li>
      ))}
    </ul>
  )
}

/**
 * Footer (T26): every published tab in the header's groups and order, contact
 * details and social links from SiteSettings, and the published legal pages.
 * With nothing set, the contact and social areas are not rendered at all.
 */
export function SiteFooter({
  nav,
  contact,
  socials,
}: {
  nav: SiteNavigation
  contact: ContactDetails
  socials: SocialLink[]
}) {
  const { groups, direct, legal, extra } = nav.footer
  const hasSiteLinks = groups.length > 0 || direct.length > 0 || extra.length > 0
  const hasContact = contact.phones.length > 0 || contact.email || contact.whatsapp || contact.officeHours
  return (
    <footer className="mg-footer" data-surface="inverse">
      <Container className="mg-footer__main">
        <div className="mg-footer__brand">
          <Wordmark tone="inverse" />
          {hasContact ? (
            <address className="mg-footer__contact">
              {contact.phones.map((phone) => (
                <p key={phone.href}>
                  {phone.label ? `${phone.label}: ` : null}
                  <a href={phone.href} dir="ltr">
                    {phone.number}
                  </a>
                </p>
              ))}
              {contact.email ? (
                <p>
                  <a href={contact.email.href}>{contact.email.address}</a>
                </p>
              ) : null}
              {contact.whatsapp ? (
                <p>
                  <a href={contact.whatsapp}>וואטסאפ</a>
                </p>
              ) : null}
              {contact.officeHours ? <p>{contact.officeHours}</p> : null}
            </address>
          ) : null}
          {socials.length > 0 ? (
            <ul aria-label="רשתות חברתיות" className="mg-footer__socials">
              {socials.map((social) => (
                <li key={social.key}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {hasSiteLinks ? (
          <nav aria-label="קישורי האתר" className="mg-footer__nav">
            {groups.map((group) => (
              <div key={group.key} className="mg-footer__column">
                <p className="mg-footer__heading">{group.label}</p>
                <LinkList links={group.links} />
              </div>
            ))}
            {direct.length > 0 || extra.length > 0 ? (
              <div className="mg-footer__column">
                <p className="mg-footer__heading">מרגליות</p>
                {direct.length > 0 ? <LinkList links={direct} /> : null}
                {extra.length > 0 ? (
                  <ul className="mg-footer__links">
                    {extra.map((link) => (
                      <li key={link.href}>
                        <a href={link.href}>{link.label}</a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}
          </nav>
        ) : null}
      </Container>
      <Container className="mg-footer__bottom">
        {legal.length > 0 ? (
          <nav aria-label="מידע משפטי">
            <ul className="mg-footer__legal">
              {legal.map((link) => (
                <li key={link.key}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <p className="mg-footer__copyright">© {new Date().getFullYear()} מרגליות</p>
      </Container>
    </footer>
  )
}
