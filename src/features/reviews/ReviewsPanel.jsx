// Feature: reviews | Matric: 2414121
import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";
import { useReviews } from "./useReviews";

export function ReviewsPanel({ shopId, user }) {
  const reviews = useReviews(shopId);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) /
          reviews.length
        ).toFixed(1)
      : null;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!user) {
      setError("Please sign in to leave a review.");
      return;
    }
    if (!comment.trim()) {
      setError("Please write a short review.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await addDoc(collection(db, "reviews"), {
        shopId,
        userId: user.uid,
        userName: user.displayName || user.email || "Student",
        rating: Number(rating),
        comment: comment.trim(),
        createdAt: serverTimestamp(),
      });
      setComment("");
      setRating(5);
    } catch (err) {
      setError(err.message || "Could not post review.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <h3>Reviews {avgRating ? `(${avgRating} / 5)` : ""}</h3>

      <form onSubmit={handleSubmit}>
        <label>
          Rating:
          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            <option value={5}>5</option>
            <option value={4}>4</option>
            <option value={3}>3</option>
            <option value={2}>2</option>
            <option value={1}>1</option>
          </select>
        </label>

        <input
          type="text"
          placeholder="Write a review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button type="submit" disabled={submitting}>
          {submitting ? "Posting..." : "Post Review"}
        </button>
      </form>

      {error && <p>{error}</p>}

      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <ul>
          {reviews.map((r) => (
            <li key={r.id}>
              <strong>{r.rating}/5</strong> — {r.userName}: {r.comment}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
