import React, { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "@/hooks";
import { reviewAPI } from "@/api/ReviewService";
import { getApiErrorMessage } from "@/utils/apiError";
import RatingStars from "./RatingStars";

interface ReviewFormProps {
  productId: string;
  onReviewSubmitted: () => void;
}

const ReviewForm = ({ productId, onReviewSubmitted }: ReviewFormProps) => {
  const { isAuthenticated } = useAuth();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (rating === 0) {
      setError("Veuillez sélectionner une note.");
      return;
    }
    if (!comment.trim()) {
      setError("Veuillez écrire un commentaire.");
      return;
    }

    setIsSubmitting(true);
    try {
      await reviewAPI.createReview({
        productId,
        rating,
        comment: comment.trim(),
      });
      setSuccess(true);
      setRating(0);
      setComment("");
      onReviewSubmitted();
    } catch (err) {
      const message = getApiErrorMessage(err, "Erreur lors de l'envoi de l'avis.");
      if (message.toLowerCase().includes("already reviewed")) {
        setError("Vous avez déjà donné votre avis sur ce produit.");
      } else {
        setError(message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-gray-50 rounded-2xl p-6 text-center">
        <p className="text-gray-500 mb-2">Connectez-vous pour laisser un avis</p>
        <Link
          to="/auth/login"
          className="text-sm text-black underline hover:text-gray-700"
        >
          Se connecter
        </Link>
      </div>
    );
  }

  if (success) {
    return (
      <div className="bg-green-50 rounded-2xl p-6 text-center" role="status" aria-live="polite">
        <p className="text-green-700 mb-2">✓ Votre avis a été publié !</p>
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="text-sm text-green-700 underline hover:text-green-800"
        >
          Fermer
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Laisser un avis</h3>

      <div className="mb-4">
        <span id="review-rating-label" className="block text-sm text-gray-600 mb-2">
          Note
        </span>
        <RatingStars
          rating={rating}
          size="lg"
          interactive
          onChange={setRating}
        />
      </div>

      <div className="mb-4">
        <label htmlFor="review-comment" className="block text-sm text-gray-600 mb-2">
          Commentaire
        </label>
        <textarea
          id="review-comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Partagez votre expérience avec ce produit..."
          rows={4}
          maxLength={2000}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">{comment.length}/2000</p>
      </div>

      {error && (
        <p role="alert" aria-live="assertive" className="text-red-600 text-sm mb-4">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="px-6 py-3 bg-black text-white rounded-3xl hover:bg-gray-800 disabled:opacity-50 transition-colors"
      >
        {isSubmitting ? "Envoi en cours..." : "Publier mon avis"}
      </button>
    </form>
  );
};

export default ReviewForm;
