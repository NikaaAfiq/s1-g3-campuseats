// Feature: allergen and halal info | Matric: 2419961
import { ALLERGENS, hasAllergenInfo } from './filters.js'

export function AllergenFilterBar({ items, filters, onChange }) {
  if (!hasAllergenInfo(items)) return null

  function toggleAvoid(allergen) {
    const avoid = filters.avoid.includes(allergen)
      ? filters.avoid.filter((a) => a !== allergen)
      : [...filters.avoid, allergen]
    onChange({ ...filters, avoid })
  }

  return (
    <div className="allergen-filter">
      <label>
        <input
          type="checkbox"
          checked={filters.halalOnly}
          onChange={(e) => onChange({ ...filters, halalOnly: e.target.checked })}
        />
        Halal only
      </label>
      <fieldset>
        <legend>Avoid</legend>
        {ALLERGENS.map((allergen) => (
          <label key={allergen}>
            <input
              type="checkbox"
              checked={filters.avoid.includes(allergen)}
              onChange={() => toggleAvoid(allergen)}
            />
            {allergen}
          </label>
        ))}
      </fieldset>
    </div>
  )
}
