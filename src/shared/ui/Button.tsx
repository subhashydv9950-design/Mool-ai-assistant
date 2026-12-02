import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  children: ReactNode
}

export function Button({ variant = 'secondary', className = '', type = 'button', children, ...props }: ButtonProps) {
  return (
    <button className={`mool-button mool-button--${variant} ${className}`.trim()} type={type} {...props}>
      {children}
    </button>
  )
}
