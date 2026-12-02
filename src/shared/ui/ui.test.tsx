import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Button, StatusBadge, Surface } from './index'

describe('shared UI primitives', () => {
  it('defaults buttons to safe non-submit behavior', () => {
    render(<Button>Save changes</Button>)
    expect(screen.getByRole('button', { name: 'Save changes' })).toHaveAttribute('type', 'button')
  })

  it('supports native disabled behavior and accessible name', () => {
    render(<Button disabled variant="primary">Continue</Button>)
    expect(screen.getByRole('button', { name: 'Continue' })).toBeDisabled()
  })

  it('renders semantic surface elements and status tones', () => {
    render(<Surface as="section" aria-label="Account panel"><StatusBadge tone="success">Verified</StatusBadge></Surface>)
    expect(screen.getByRole('region', { name: 'Account panel' })).toBeInTheDocument()
    expect(screen.getByText('Verified')).toHaveClass('mool-status--success')
  })
})
