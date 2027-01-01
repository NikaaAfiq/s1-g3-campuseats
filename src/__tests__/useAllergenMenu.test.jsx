// Feature: Allergen and halal info
// Owner: 2419961
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useAllergenMenu } from '../features/allergens/useAllergenMenu.js'
import { subscribeToMenu } from '../services/vendors.js'

vi.mock('../services/vendors.js', () => ({
  subscribeToMenu: vi.fn(),
}))

const dishes = [
  { id: 'a', name: 'Teh Tarik', halal: true, allergens: ['dairy'] },
  { id: 'b', name: 'Mystery Noodles', halal: false, allergens: ['gluten', 'egg'] },
]

describe('useAllergenMenu', () => {
  let unsubscribe

  beforeEach(() => {
    unsubscribe = vi.fn()
    subscribeToMenu.mockReset()
    subscribeToMenu.mockReturnValue(unsubscribe)
  })

  it('listens to the menu of the given vendor and returns its dishes', () => {
    const { result } = renderHook(() => useAllergenMenu('v1'))
    expect(subscribeToMenu).toHaveBeenCalledWith('v1', expect.any(Function), expect.any(Function))
    act(() => subscribeToMenu.mock.calls[0][1](dishes))
    expect(result.current.menu).toHaveLength(2)
    expect(result.current.shown).toHaveLength(2)
  })

  it('narrows the shown dishes when a filter is set', () => {
    const { result } = renderHook(() => useAllergenMenu('v1'))
    act(() => subscribeToMenu.mock.calls[0][1](dishes))
    act(() => result.current.setFilters({ halalOnly: true, avoid: [] }))
    expect(result.current.shown.map((d) => d.id)).toEqual(['a'])
    expect(result.current.menu).toHaveLength(2)
  })

  it('stops listening when the page closes', () => {
    const { unmount } = renderHook(() => useAllergenMenu('v1'))
    unmount()
    expect(unsubscribe).toHaveBeenCalledTimes(1)
  })

  it('stops the old listener and starts a new one when the vendor changes', () => {
    const { rerender } = renderHook(({ id }) => useAllergenMenu(id), { initialProps: { id: 'v1' } })
    rerender({ id: 'v2' })
    expect(unsubscribe).toHaveBeenCalledTimes(1)
    expect(subscribeToMenu).toHaveBeenLastCalledWith('v2', expect.any(Function), expect.any(Function))
  })
})
