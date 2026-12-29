export function toggleFavourite(favourites, itemId) {
    const list = Array.isArray(favourites) ? favourites: []
    return list.includes(itemId)
    ? list.filter((id) => id !== itemId)
    : [...list, itemId]
}