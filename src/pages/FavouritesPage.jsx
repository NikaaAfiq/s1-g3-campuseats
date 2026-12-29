import { Link } from 'react-router'
import { useFavourites } from '../hooks/useFavourites.js'
import { useCart } from '../hooks/useCart.js'

function FavouritesPage() {
  const { favourites, toggle } = useFavourites()
  const { addToCart } = useCart()

  if (favourites.length === 0) {
    return (
      <section>
        <h2 className="section-title">Favourites</h2>
        <p className="muted">
          No favourites yet. Tap ♡ Save on a menu item. <Link to="/">Browse vendors</Link>
        </p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">Favourites</h2>
      <ul className="cart-list">
        {favourites.map((item) => (
          <li key={item.id} className="card cart-line">
            <div>
              <p className="cart-name">
                {item.name} · RM {Number(item.price).toFixed(2)}
              </p>
              <p className="muted">{item.vendorName}</p>
            </div>

            <div>
              <button
                type="button"
                className="btn btn-small"
                onClick={() => addToCart(item)}
                disabled={!item.available}
              >
                Add to cart
              </button>
              <button
                type="button"
                className="link danger"
                onClick={() => toggle(item)}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default FavouritesPage