// Feature: allergen and halal info | Matric: 2419961
import { ALLERGENS } from './filters.js'

export function AllergenFields({ value, onChange }) {
  function toggleAllergen(allergen) {
    const allergens = value.allergens.includes(allergen)
      ? value.allergens.filter((a) => a !== allergen)
      : [...value.allergens, allergen]
    onChange({ ...value, allergens })
  }

  return (
    <div className="allergen-fields">
      <label>
        <input
          type="checkbox"
          checked={value.halal}
          onChange={(e) => onChange({ ...value, halal: e.target.checked })}
        />
        Halal
      </label>
      <fieldset>
        <legend>Contains</legend>
        {ALLERGENS.map((allergen) => (
          <label key={allergen}>
            <input
              type="checkbox"
              checked={value.allergens.includes(allergen)}
              onChange={() => toggleAllergen(allergen)}
            />
            {allergen}
          </label>
        ))}
      </fieldset>
    </div>
  )
}
