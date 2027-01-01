// Feature: Allergen and halal info
// Owner: 2419961
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AllergenBadges, filterMenu, hasAllergenInfo } from '../features/allergens'

const items = [
  { id: 'a', name: 'Nasi Lemak Ayam', halal: true, allergens: ['peanuts', 'fish'] },
  { id: 'b', name: 'Teh Tarik', halal: true, allergens: ['dairy'] },
  { id: 'c', name: 'Mystery Dish', halal: false, allergens: [] },
  { id: 'd', name: 'Old Item' },
]

describe('filterMenu', () => {
  it('returns every item when no filter is set', () => {
    expect(filterMenu(items)).toHaveLength(4)
  })

  it('keeps only halal items when halalOnly is on', () => {
    const result = filterMenu(items, { halalOnly: true })
    expect(result.map((i) => i.id)).toEqual(['a', 'b'])
  })

  it('removes items that contain an allergen to avoid', () => {
    const result = filterMenu(items, { avoid: ['peanuts'] })
    expect(result.map((i) => i.id)).toEqual(['b', 'c', 'd'])
  })

  it('combines halalOnly with avoided allergens', () => {
    const result = filterMenu(items, { halalOnly: true, avoid: ['dairy', 'fish'] })
    expect(result).toEqual([])
  })

  it('keeps items with no allergen data when only avoiding allergens (edge case)', () => {
    const result = filterMenu([{ id: 'd', name: 'Old Item' }], { avoid: ['soy'] })
    expect(result).toHaveLength(1)
  })
})

describe('hasAllergenInfo', () => {
  it('is true when at least one item has halal or allergens data', () => {
    expect(hasAllergenInfo(items)).toBe(true)
  })

  it('is false when no item has the data', () => {
    expect(hasAllergenInfo([{ id: 'd', name: 'Old Item' }])).toBe(false)
  })
})

describe('AllergenBadges', () => {
  it('shows the Halal badge and the allergens', () => {
    render(<AllergenBadges item={items[0]} />)
    expect(screen.getByText('Halal')).toBeInTheDocument()
    expect(screen.getByText('Contains: peanuts, fish')).toBeInTheDocument()
  })

  it('shows nothing for an item without halal or allergen data', () => {
    const { container } = render(<AllergenBadges item={items[3]} />)
    expect(container).toBeEmptyDOMElement()
  })
})
