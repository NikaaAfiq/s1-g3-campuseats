// Feature: Allergen and halal info
// Owner: 2419961
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AllergenFilterBar } from '../features/allergens'

const withData = [{ id: 'a', name: 'Teh Tarik', halal: true, allergens: ['dairy'] }]
const noFilters = { halalOnly: false, avoid: [] }

describe('AllergenFilterBar', () => {
  it('shows nothing when no dish has halal or allergen data', () => {
    const { container } = render(
      <AllergenFilterBar items={[{ id: 'x' }]} filters={noFilters} onChange={() => {}} />
    )
    expect(container).toBeEmptyDOMElement()
  })

  it('reports halalOnly when Halal only is ticked', async () => {
    const onChange = vi.fn()
    render(<AllergenFilterBar items={withData} filters={noFilters} onChange={onChange} />)
    await userEvent.click(screen.getByLabelText('Halal only'))
    expect(onChange).toHaveBeenCalledWith({ halalOnly: true, avoid: [] })
  })

  it('adds and removes an allergen to avoid', async () => {
    const onChange = vi.fn()
    const { rerender } = render(
      <AllergenFilterBar items={withData} filters={noFilters} onChange={onChange} />
    )
    await userEvent.click(screen.getByLabelText('dairy'))
    expect(onChange).toHaveBeenLastCalledWith({ halalOnly: false, avoid: ['dairy'] })

    rerender(
      <AllergenFilterBar
        items={withData}
        filters={{ halalOnly: false, avoid: ['dairy'] }}
        onChange={onChange}
      />
    )
    await userEvent.click(screen.getByLabelText('dairy'))
    expect(onChange).toHaveBeenLastCalledWith({ halalOnly: false, avoid: [] })
  })
})
