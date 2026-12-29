import { useCallback, useContext, useEffect, useState } from 'react'
import { FavouritesContext } from './favourites-context.js'
import { useAuth } from '../hooks/useAuth.js'
import { toggleFavourite } from '../features.js'
import { subscribeToFavourites, addFavourite, removeFavourite } from '../services/favourites.js'

export function FavouritesProvider({ children }){
    const { user } = useAuth()
    const [favourites, setFavourites] = useState([])

    useEffect(() => {
        if (!user) {
            setFavourites([])
            return
        }
        const unsubscribe = subscribeToFavourites(user.uid, setFavourites)
        return unsubscribe
    }, [user])

    const toggle = useCallback(async (item) => {
        if (!user) return
        const isFav = favourites.some((f) => f.id === item.id)
        if (isFav){
            await removeFavourite(user.uid, item.id)
        } else{
            await addFavourite(user.uid, item)
        }
        setFavourites((prev) => {
            const ids = toggleFavourite(prev.map((f) => f.id), item.id)
            return ids.map((id) =>
            id === item.id ? { id: item.id, ...item} : prev.find((f) => f.id === id)
        )
        })
    }, [user, favourites])

    return (
        <FavouritesContext.Provider value={{favourites, toggle }}>
            {children}
        </FavouritesContext.Provider>
    )
}