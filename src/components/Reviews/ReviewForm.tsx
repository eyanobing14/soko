import React, { useState } from "react";
import { useAuth } from "@/hooks";
import { reviewAPI } from "@/api/ReviewService";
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
      setError("Veuillez sélectionner une note");
      return;
    }
    if (!comment.trim()) {
      setError("Veuillez écrire un commentaire");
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
    } catch (err: any) {
      if (err.response?.data?.message?.includes("already reviewed")) {
        setError("Vous avez déjà reviewé ce produit");
      } else {
        setError("Erreur lors de l'envoi du review");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-gray-50 rounded-2xl p-6 text-center">
        <p className="text-gray-500 mb-2">Connectez-vous pour laisser un avis</p>
        <a
          href="/auth/login"
          className="text-sm text-black underline hover:text-gray-700"
        >
          Se connecter
        </a>
      </div>
    );
  }

  if (success) {
    return (
      <div className="bg-green-50 rounded-2xl p-6 text-center">
        <p className="text-green-700 mb-2">✓ Votre avis a été publié !</p>
        <button
          onClick={() => setSuccess(false)}
          className="text-sm text-green-600 underline hover:text-green-800"
        >
          Écrire un autre avis
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Laisser un avis</h3>

      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-2">Note</label>
        <RatingStars
          rating={rating}
          size="lg"
          interactive
          onChange={setRating}
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-2">Commentaire</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Partagez votre expérience avec ce produit..."
          rows={4}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black resize-none"
        />
      </div>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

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
