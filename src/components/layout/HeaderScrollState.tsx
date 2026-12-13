'use client'

import { useEffect } from 'react'

/** Marks the header as scrolled (T23) so CSS can tighten it. No layout shift: only the bar's own height changes. */
export function HeaderScrollState() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>('[data-site-header]')
    if (!header) return
    const update = () => header.toggleAttribute('data-scrolled', window.scrollY > 8)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return null
}
