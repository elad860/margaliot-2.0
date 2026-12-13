import type { ElementType, ReactNode } from 'react'

/** Centred content column: max width and side gutters from tokens (T21). */
export function Container({
  as: Tag = 'div',
  className = '',
  children,
}: {
  as?: ElementType
  className?: string
  children: ReactNode
}) {
  return <Tag className={`mg-container ${className}`.trim()}>{children}</Tag>
}
