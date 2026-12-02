import type { HTMLAttributes } from 'react'

export type StatusTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'

export interface StatusBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: StatusTone
}

export function StatusBadge({ tone = 'neutral', className = '', children, ...props }: StatusBadgeProps) {
  const classes = ['mool-status', `mool-status--${tone}`, className].filter(Boolean).join(' ')
  return <span className={classes} {...props}>{children}</span>
}
