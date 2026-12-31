import { memo } from 'react'
import { useFavourites } from '../hooks/useFavourites.js'
import { AllergenBadges } from '../features/allergens'

// MenuItemCard gets one item through props and reports clicks upward through onAdd.
function MenuItemCard({ item, onAdd }) {
  const { favourites, toggle } = useFavourites()
  const isFav = favourites.some((f) => f.id === item.id)

  return (
    <article className="card menu-card">
      {item.photoUrl ? (
            <img
                className="photo"
                src={item.photoUrl}
                alt={item.name}
             />
      ) : (
            <div className="thumb" aria-hidden="true">
                {item.name.charAt(0)}
            </div>
      )}
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <AllergenBadges item={item} />
      <p className="price">RM {item.price.toFixed(2)}</p>
      <button 
        type="button"
        className="btn btn-small"
        onClick={() => toggle(item)}  
        aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'}
      >
        {isFav ? '♥ Saved' : '♡ Save'}
      </button>
      <button className="btn" disabled={!item.available} onClick={() => onAdd(item)}>
        {item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

export default memo(MenuItemCard)
