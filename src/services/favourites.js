import { collection, doc, onSnapshot, setDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../firebase.js'

export function subscribeToFavourites(uid, onData, onError) {
    return onSnapshot(
        collection(db, 'users', uid, 'favourites'),
        (snapshot) =>
            onData(snapshot.docs.map((d) => ({ id: d.id, vendorId: d.vendorId, ...d.data() }))),
        onError,
    )
}

export async function addFavourite(uid, item){
    return setDoc(doc(db, 'users', uid, 'favourites', item.id), {
        name: item.name,
        price: item.price,
        description: item.description ?? '',
        category: item.category ?? '',
        available: item.available ?? true,
        photoUrl: item.photoUrl ?? null,
        vendorId: item.vendorId,
        vendorName: item.vendorName ?? '',
        vendorOwnerUid: item.vendorOwnerUid ?? null,
        addedAt: Date.now(),
    })
}

export async function removeFavourite(uid, itemId) {
    return deleteDoc(doc(db, 'users', uid, 'favourites', itemId))
}