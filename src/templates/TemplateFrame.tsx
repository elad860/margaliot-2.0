import type { ReactNode } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { PageHero } from '@/components/content/PageHero'
import { Container } from '@/components/ui/Container'
import type { TemplateKey } from '@/config/site-map'
import type { Page } from '@/payload-types'

/**
 * Shared frame of every system-page template (T14, styled in T22): a page head
 * with one h1 and the hero text, then the template's data region and the
 * editor's blocks. `data-template` and `data-character` are the hooks for the
 * per-template character (tokens layer 3; Phase 2).
 * `heading` replaces the fixed page name as the h1 (home page only).
 */
export function TemplateFrame({
  page,
  template,
  heading,
  children,
}: {
  page: Page
  template: TemplateKey
  heading?: string
  children?: ReactNode
}) {
  const hero = heading ? { ...page.hero, heading: null } : page.hero
  return (
    <article data-template={template} data-character={template} className="mg-page">
      <header className="mg-page__head">
        <Container>
          <h1 className="mg-page__title">{heading ?? page.title}</h1>
          <PageHero hero={hero} />
        </Container>
      </header>
      <Container className="mg-page__body">
        {children}
        <RenderBlocks blocks={page.layout} />
      </Container>
    </article>
  )
}
