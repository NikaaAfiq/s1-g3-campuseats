// Feature: Allergen and halal info
// Owner: 2419961
export function AllergenBadges({ item }) {
  const allergens = item.allergens ?? []
  if (!item.halal && allergens.length === 0) return null

  return (
    <div className="allergen-badges">
      {item.halal && <span className="badge badge-halal">Halal</span>}
      {allergens.length > 0 && (
        <span className="badge badge-allergen">
          Contains: {allergens.join(', ')}
        </span>
      )}
    </div>
  )
}
