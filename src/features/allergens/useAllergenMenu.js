// Feature: Allergen and halal info
// Owner: 2419961
import { useEffect, useState } from 'react'
import { subscribeToMenu } from '../../services/vendors.js'
import { filterMenu } from './filters.js'

export function useAllergenMenu(vendorId) {
  const [menu, setMenu] = useState([])
  const [filters, setFilters] = useState({ halalOnly: false, avoid: [] })
  const [error, setError] = useState(null)

  useEffect(() => {
    const unsubscribe = subscribeToMenu(vendorId, setMenu, (err) => setError(err.message))
    return unsubscribe
  }, [vendorId])

  return { menu, shown: filterMenu(menu, filters), filters, setFilters, error }
}
