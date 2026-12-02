import type { HTMLAttributes, ReactNode } from 'react'

type BadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'accent'

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone
  children: ReactNode
}

export function Badge({ tone = 'neutral', className = '', children, ...props }: BadgeProps) {
  return <span className={`mool-badge mool-badge--${tone} ${className}`.trim()} {...props}>{children}</span>
}
