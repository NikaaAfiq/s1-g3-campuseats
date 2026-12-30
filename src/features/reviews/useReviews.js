// Feature: reviews | Matric: 2414121
import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../../firebase";

export function useReviews(shopId) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (!shopId) return;
    const q = query(collection(db, "reviews"), where("shopId", "==", shopId));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setReviews(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, [shopId]);

  return reviews;
}
