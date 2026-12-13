'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { Icon } from '@/components/ui/Icon'
import type { HeaderEntry } from '@/lib/navigation'

/**
 * Desktop navigation (T24): groups open as disclosure panels (not ARIA menus —
 * they hold ordinary links). One panel at a time. Esc closes and returns focus
 * to the group button; a click outside or a page change closes it.
 * Published pages only (the data comes from buildNavigation).
 */
export function DesktopNav({ entries }: { entries: HeaderEntry[] }) {
  const pathname = usePathname()
  // A panel stays open only on the page where it was opened; navigating closes it.
  const [state, setState] = useState<{ key: string; path: string } | null>(null)
  const open = state?.path === pathname ? state.key : null
  const setOpen = (key: string | null) => setState(key ? { key, path: pathname } : null)
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setState(null)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      const button = rootRef.current?.querySelector<HTMLButtonElement>(`[data-group-button="${open}"]`)
      setState(null)
      button?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (entries.length === 0) return null

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <nav aria-label="ראשי" className="mg-desktop-nav" ref={rootRef}>
      <ul className="mg-desktop-nav__list">
        {entries.map((entry) => {
          if (entry.type === 'link') {
            return (
              <li key={entry.link.key}>
                <Link
                  href={entry.link.href}
                  className="mg-nav-item"
                  aria-current={isCurrent(entry.link.href) ? 'page' : undefined}
                >
                  {entry.link.label}
                </Link>
              </li>
            )
          }
          if (entry.displayAs === 'link') {
            const link = entry.links[0]!
            return (
              <li key={entry.key}>
                <Link
                  href={link.href}
                  className="mg-nav-item"
                  aria-current={isCurrent(link.href) ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              </li>
            )
          }
          const panelId = `nav-panel-${entry.key}`
          const expanded = open === entry.key
          const holdsCurrent = entry.links.some((link) => isCurrent(link.href))
          return (
            <li key={entry.key} className="mg-desktop-nav__group">
              <button
                type="button"
                className="mg-nav-item"
                aria-expanded={expanded}
                aria-controls={panelId}
                data-group-button={entry.key}
                data-current={holdsCurrent ? 'true' : undefined}
                onClick={() => setOpen(expanded ? null : entry.key)}
              >
                {entry.label}
                <Icon name="chevronDown" size="sm" className="mg-nav-item__chevron" />
              </button>
              <div id={panelId} className="mg-dropdown" hidden={!expanded}>
                <ul>
                  {entry.links.map((link) => (
                    <li key={link.key}>
                      <Link
                        href={link.href}
                        className="mg-dropdown__link"
                        aria-current={isCurrent(link.href) ? 'page' : undefined}
                      >
                        <span className="mg-dropdown__label">{link.label}</span>
                        {link.description ? (
                          <span className="mg-dropdown__description">{link.description}</span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
