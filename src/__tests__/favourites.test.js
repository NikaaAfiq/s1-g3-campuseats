import { describe, it, expect } from 'vitest'
import { toggleFavourite } from '../features.js'

describe('toggleFavourite', () => {
    it('adds a favourite', () => {
        expect(toggleFavourite([], 'item1')).toEqual(['item1'])
    })

    it('removes a favourite', () => {
        expect(toggleFavourite(['item1', 'item2'], 'item1')).toEqual(['item2'])
    })

    it('toggling twice returns the original list (edge case)', () => {
        const once = toggleFavourite([], 'item1')
        expect(toggleFavourite(once, 'item1')).toEqual([])
    })
})