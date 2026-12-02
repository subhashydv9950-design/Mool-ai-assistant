import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('MOOL AI foundation workspace', () => {
  it('renders the command center and makes no claim that AI execution is live', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /one place/i })).toBeInTheDocument()
    expect(screen.getByText(/AI execution is not connected yet/i)).toBeInTheDocument()
  })

  it('provides mobile navigation with valid in-page destinations', () => {
    render(<App />)
    const mobileNavigation = screen.getByRole('navigation', { name: 'Mobile navigation' })
    const links = within(mobileNavigation).getAllByRole('link')
    expect(links).toHaveLength(4)
    for (const link of links) {
      const target = link.getAttribute('href')
      expect(target).toBeTruthy()
      expect(document.querySelector(target as string)).toBeInTheDocument()
    }
  })

  it('filters modules by category', () => {
    render(<App />)
    const categoryFilters = screen.getByRole('group', { name: /filter modules/i })
    fireEvent.click(within(categoryFilters).getByRole('button', { name: 'Create' }))
    expect(screen.getByRole('heading', { name: 'Image Studio' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Learning Hub' })).not.toBeInTheDocument()
  })

  it('filters modules by search and offers a clear state', () => {
    render(<App />)
    fireEvent.change(screen.getByRole('textbox', { name: /find an available module/i }), { target: { value: 'robotics' } })
    expect(screen.getByRole('heading', { name: /no matching modules/i })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /clear filters/i }))
    expect(screen.getAllByRole('heading', { name: 'AI Chat' })).toHaveLength(1)
  })
})
