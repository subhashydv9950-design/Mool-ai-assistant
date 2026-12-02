import type { HTMLAttributes, ReactNode } from 'react'

export interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  as?: 'section' | 'article' | 'div'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  children: ReactNode
}

export function Surface({ as: Element = 'div', padding = 'md', className = '', children, ...props }: SurfaceProps) {
  const classes = ['mool-surface', `mool-surface--${padding}`, className].filter(Boolean).join(' ')
  return <Element className={classes} {...props}>{children}</Element>
}
