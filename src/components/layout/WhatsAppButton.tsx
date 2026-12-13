import { Icon } from '@/components/ui/Icon'

/**
 * Floating WhatsApp button (T27), at the bottom end corner (left in RTL).
 * Rendered only when SiteSettings has a valid WhatsApp number; the href is
 * built by whatsappHref(). Never a placeholder number.
 */
export function WhatsAppButton({ href }: { href: string | null }) {
  if (!href) return null
  return (
    <a href={href} className="mg-floating-whatsapp" target="_blank" rel="noopener noreferrer">
      <Icon name="message" />
      <span className="visually-hidden">שליחת הודעה בוואטסאפ</span>
    </a>
  )
}
