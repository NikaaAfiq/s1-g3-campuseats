// Feature: Allergen and halal info
// Owner: 2419961
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AllergenFields } from '../features/allergens'

const empty = { halal: false, allergens: [] }

describe('AllergenFields', () => {
  it('reports halal when the Halal box is ticked', async () => {
    const onChange = vi.fn()
    render(<AllergenFields value={empty} onChange={onChange} />)
    await userEvent.click(screen.getByLabelText('Halal'))
    expect(onChange).toHaveBeenCalledWith({ halal: true, allergens: [] })
  })

  it('adds an allergen to the list', async () => {
    const onChange = vi.fn()
    render(<AllergenFields value={empty} onChange={onChange} />)
    await userEvent.click(screen.getByLabelText('egg'))
    expect(onChange).toHaveBeenCalledWith({ halal: false, allergens: ['egg'] })
  })

  it('removes an allergen that is already ticked', async () => {
    const onChange = vi.fn()
    render(<AllergenFields value={{ halal: true, allergens: ['egg', 'soy'] }} onChange={onChange} />)
    await userEvent.click(screen.getByLabelText('egg'))
    expect(onChange).toHaveBeenCalledWith({ halal: true, allergens: ['soy'] })
  })
})
