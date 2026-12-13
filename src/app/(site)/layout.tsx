import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import type { ReactNode } from 'react'

import { LivePreviewListener } from '@/components/cms/LivePreviewListener'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SkipLink } from '@/components/layout/SkipLink'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'
import { JsonLdScript } from '@/components/seo/JsonLdScript'
import { getNavigation, getSiteSettings } from '@/lib/cms'
import { getContactDetails, getSocialLinks, whatsappHref } from '@/lib/contact'
import { getServerEnv, isProduction } from '@/lib/env'
import { organizationJsonLd } from '@/lib/seo/json-ld'
import { SITE_NAME } from '@/lib/seo/metadata'
import '@/styles/theme.css'

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(getServerEnv().NEXT_PUBLIC_SITE_URL),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    // Every non-production environment is noindex, whatever the content (ADR-0002).
    robots: isProduction() ? undefined : { index: false, follow: false },
  }
}

/**
 * Root layout of the public site. Language and direction are set here once,
 * never per component (ARCHITECTURE-PROPOSAL §10).
 * Header, footer and the floating WhatsApp button are fed by the
 * published-only navigation (T13) and SiteSettings (T23–T27).
 */
export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [{ isEnabled: preview }, nav, settings] = await Promise.all([
    draftMode(),
    getNavigation(),
    getSiteSettings(),
  ])
  const socials = getSocialLinks(settings)
  const siteUrl = getServerEnv().NEXT_PUBLIC_SITE_URL
  return (
    <html lang="he" dir="rtl">
      <body>
        <SkipLink />
        <SiteHeader nav={nav} socials={socials} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter nav={nav} contact={getContactDetails(settings)} socials={socials} />
        <WhatsAppButton href={whatsappHref(settings.whatsappNumber, null, settings.defaultWhatsappMessage)} />
        <JsonLdScript
          data={organizationJsonLd({
            name: settings.organisationName?.trim() || SITE_NAME,
            siteUrl,
            sameAs: socials.map((social) => social.href),
          })}
        />
        {preview ? <LivePreviewListener serverURL={siteUrl} /> : null}
      </body>
    </html>
  )
}
