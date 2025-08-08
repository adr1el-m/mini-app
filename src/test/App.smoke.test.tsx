import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import App from '../App'

describe('App', () => {
  it('renders without crashing', () => {
    const { getByRole } = render(<App />)
    // Header banner should exist
    expect(getByRole('banner')).toBeInTheDocument()
  })
})



