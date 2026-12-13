import Link from 'next/link'

import { TripDetails } from '@/components/content/TripDetails'
import { HOME_DEFAULT_HEADING } from '@/config/approved-copy'
import { getNavigation, getNextTrip, getParashot } from '@/lib/cms'
import { childPath } from '@/lib/cms/paths'
import { getServerEnv } from '@/lib/env'
import { absoluteUrl } from '@/lib/seo/json-ld'
import type { Page } from '@/payload-types'

import { TemplateFrame } from './TemplateFrame'

/**
 * Home (T14; composed in T33): next-trip summary, a link per published tab,
 * latest parasha. Every region is hidden when it has no published data.
 * The h1 is the hero heading set in the CMS, else HOME_DEFAULT_HEADING.
 */
export async function HomeTemplate({ page }: { page: Page }) {
  const [trip, nav, parashot] = await Promise.all([getNextTrip(), getNavigation(), getParashot()])
  const latest = parashot[0]
  return (
    <TemplateFrame page={page} template="home" heading={page.hero?.heading?.trim() || HOME_DEFAULT_HEADING}>
      {trip ? (
        <TripDetails trip={trip} url={absoluteUrl(getServerEnv().NEXT_PUBLIC_SITE_URL, '/next-trip')} />
      ) : null}
      {nav.publishedTabs.length > 0 ? (
        <ul data-region="tabs" className="mg-tab-index">
          {nav.publishedTabs.map((tab) => (
            <li key={tab.key}>
              <Link href={tab.href} className="mg-tab-index__link">
                <span className="mg-tab-index__label">{tab.label}</span>
                {tab.description ? (
                  <span className="mg-tab-index__description">{tab.description}</span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      {latest ? (
        <p data-region="latest-parasha">
          <Link href={childPath('parashot', latest.slug)}>{latest.name}</Link>
        </p>
      ) : null}
    </TemplateFrame>
  )
}
