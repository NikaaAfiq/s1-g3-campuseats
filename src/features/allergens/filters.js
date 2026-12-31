// Feature: allergen and halal info | Matric: 2419961
export const ALLERGENS = ['peanuts', 'egg', 'dairy', 'gluten', 'fish', 'shellfish', 'soy']

export function filterMenu(items, { halalOnly = false, avoid = [] } = {}) {
  return items.filter((item) => {
    if (halalOnly && item.halal !== true) return false
    const allergens = item.allergens ?? []
    return !avoid.some((a) => allergens.includes(a))
  })
}

export function hasAllergenInfo(items) {
  return items.some((item) => item.halal !== undefined || item.allergens !== undefined)
}
