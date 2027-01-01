// Feature: Allergen and halal info
// Owner: 2419961
import { doc, updateDoc } from 'firebase/firestore'
import { db } from '../../firebase.js'

export const setItemInfo = (vendorId, itemId, { halal, allergens }) =>
  updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { halal, allergens })
