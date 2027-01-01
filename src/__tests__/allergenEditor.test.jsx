// Feature: Allergen and halal info
// Owner: 2419961
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AllergenEditor } from '../features/allergens/AllergenEditor.jsx'
import { setItemInfo } from '../features/allergens/service.js'

vi.mock('../features/allergens/service.js', () => ({
  setItemInfo: vi.fn(),
}))

const item = { id: 'm1', name: 'Teh Tarik', halal: true, allergens: ['dairy'] }

describe('AllergenEditor', () => {
  beforeEach(() => {
    setItemInfo.mockReset()
    setItemInfo.mockResolvedValue()
  })

  it('starts closed and opens with the saved values', async () => {
    render(<AllergenEditor vendorId="v1" item={item} />)
    expect(screen.queryByLabelText('Halal')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Edit halal and allergens' }))
    expect(screen.getByLabelText('Halal')).toBeChecked()
    expect(screen.getByLabelText('dairy')).toBeChecked()
  })

  it('saves the changed values for the right dish', async () => {
    render(<AllergenEditor vendorId="v1" item={item} />)
    await userEvent.click(screen.getByRole('button', { name: 'Edit halal and allergens' }))
    await userEvent.click(screen.getByLabelText('gluten'))
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(setItemInfo).toHaveBeenCalledWith('v1', 'm1', { halal: true, allergens: ['dairy', 'gluten'] })
  })

  it('does not save when cancelled', async () => {
    render(<AllergenEditor vendorId="v1" item={item} />)
    await userEvent.click(screen.getByRole('button', { name: 'Edit halal and allergens' }))
    await userEvent.click(screen.getByLabelText('Halal'))
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(setItemInfo).not.toHaveBeenCalled()
  })
})
