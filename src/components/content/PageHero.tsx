import type { Page } from '@/payload-types'

/**
 * Page intro under the h1 (styled in T22; the full visual Hero block is T28).
 * Renders nothing when the hero is empty.
 */
export function PageHero({ hero }: { hero: Page['hero'] }) {
  const heading = hero?.heading?.trim()
  const subheading = hero?.subheading?.trim()
  if (!heading && !subheading) return null
  return (
    <div data-region="hero" className="mg-page__intro">
      {heading ? <p className="mg-page__kicker">{heading}</p> : null}
      {subheading ? <p className="mg-page__lead">{subheading}</p> : null}
    </div>
  )
}
