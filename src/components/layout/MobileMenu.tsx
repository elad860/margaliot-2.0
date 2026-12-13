'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { Icon } from '@/components/ui/Icon'
import type { SocialLink } from '@/lib/contact'
import type { HeaderEntry } from '@/lib/navigation'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Mobile menu (T25): a sheet that opens from the start side (right in RTL),
 * groups as accordions in the header's order, social links at the bottom.
 * Modal: focus is trapped, Esc and the close button close it and return focus
 * to the menu button, and the page behind does not scroll.
 */
export function MobileMenu({
  entries,
  cta,
  socials,
}: {
  entries: HeaderEntry[]
  cta: { label: string; href: string } | null
  socials: SocialLink[]
}) {
  const pathname = usePathname()
  // The menu is open for the page it was opened on; navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null)
  const [expanded, setExpanded] = useState<string | null>(null)
  const sheetRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const sheet = sheetRef.current
    sheet?.querySelector<HTMLElement>(FOCUSABLE)?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const button = buttonRef.current

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpenOn(null)
        return
      }
      if (event.key !== 'Tab' || !sheet) return
      const items = [...sheet.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null,
      )
      const first = items[0]
      const last = items[items.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      button?.focus()
    }
  }, [open])

  if (entries.length === 0 && !cta && socials.length === 0) return null

  return (
    <div className="mg-mobile-menu">
      <button
        ref={buttonRef}
        type="button"
        className="mg-icon-button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
      >
        <Icon name="menu" />
        <span className="visually-hidden">פתיחת התפריט</span>
      </button>
      <div className="mg-mobile-menu__backdrop" hidden={!open} onClick={() => setOpen(false)} />
      <div
        id="mobile-menu"
        ref={sheetRef}
        className="mg-mobile-menu__sheet"
        role="dialog"
        aria-modal="true"
        aria-label="תפריט"
        hidden={!open}
      >
        <div className="mg-mobile-menu__top">
          <span className="mg-mobile-menu__title" aria-hidden="true">
            תפריט
          </span>
          <button type="button" className="mg-icon-button" onClick={() => setOpen(false)}>
            <Icon name="close" />
            <span className="visually-hidden">סגירת התפריט</span>
          </button>
        </div>
        <nav aria-label="ניווט במובייל" className="mg-mobile-menu__nav">
          <ul>
            {entries.map((entry) => {
              if (entry.type === 'link' || entry.displayAs === 'link') {
                const link = entry.type === 'link' ? entry.link : entry.links[0]!
                return (
                  <li key={link.key}>
                    <Link
                      href={link.href}
                      className="mg-mobile-menu__item"
                      aria-current={pathname === link.href ? 'page' : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              }
              const panelId = `mobile-group-${entry.key}`
              const isOpen = expanded === entry.key
              return (
                <li key={entry.key}>
                  <button
                    type="button"
                    className="mg-mobile-menu__item"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setExpanded(isOpen ? null : entry.key)}
                  >
                    {entry.label}
                    <Icon name="chevronDown" size="sm" className="mg-nav-item__chevron" />
                  </button>
                  <ul id={panelId} className="mg-mobile-menu__sublist" hidden={!isOpen}>
                    {entry.links.map((link) => (
                      <li key={link.key}>
                        <Link
                          href={link.href}
                          className="mg-mobile-menu__subitem"
                          aria-current={pathname === link.href ? 'page' : undefined}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ul>
        </nav>
        {cta ? (
          <Link href={cta.href} className="mg-button mg-button--primary mg-mobile-menu__cta">
            {cta.label}
          </Link>
        ) : null}
        {socials.length > 0 ? (
          <ul className="mg-mobile-menu__socials" aria-label="רשתות חברתיות">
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
    </div>
  )
}
