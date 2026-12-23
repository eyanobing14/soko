import React, { useEffect, useState } from "react";
import { reviewAPI } from "@/api/ReviewService";
import { useAuth } from "@/hooks";
import RatingStars from "./RatingStars";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { getApiErrorMessage } from "@/utils/apiError";
import type { Review } from "@/types";

interface ReviewListProps {
  productId: string;
  refreshTrigger?: number;
}

const ReviewList = ({ productId, refreshTrigger }: ReviewListProps) => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [ratingInfo, setRatingInfo] = useState({ average: 0, count: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError("");
    Promise.all([
      reviewAPI.getReviewsByProduct(productId),
      reviewAPI.getProductRating(productId),
    ])
      .then(([reviewsData, ratingData]) => {
        if (!active) return;
        setReviews(reviewsData);
        setRatingInfo(ratingData);
      })
      .catch((err) => {
        if (active) {
          setError(getApiErrorMessage(err, "Impossible de charger les avis."));
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [productId, refreshTrigger]);

  const handleDelete = async () => {
    if (!pendingDeleteId) return;
    const reviewId = pendingDeleteId;
    setError("");
    setIsDeleting(true);
    try {
      await reviewAPI.deleteReview(reviewId);
      setReviews(reviews.filter((r) => r.id !== reviewId));
      const newRating = await reviewAPI.getProductRating(productId);
      setRatingInfo(newRating);
      setPendingDeleteId(null);
    } catch (err) {
      setError(getApiErrorMessage(err, "Impossible de supprimer cet avis."));
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="text-gray-600 text-center py-8" role="status" aria-live="polite">
        Chargement des avis...
      </div>
    );
  }

  return (
    <div>
      {error && (
        <p role="alert" className="mb-4 p-3 rounded-lg bg-red-100 text-red-700 text-sm">
          {error}
        </p>
      )}
      {/* Rating Summary */}
      <div className="flex items-center gap-4 mb-6">
        <div className="text-center">
          <p className="text-4xl font-light text-gray-900">
            {ratingInfo.average?.toFixed(1) || "0.0"}
          </p>
          <RatingStars rating={ratingInfo.average || 0} size="md" />
          <p className="text-sm text-gray-500 mt-1">
            {ratingInfo.count || 0} avis
          </p>
        </div>
        <div className="flex-1">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = reviews.filter((r) => r.rating === star).length;
            const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
            return (
              <div key={star} className="flex items-center gap-2">
                <span className="text-xs text-gray-500 w-4">{star}</span>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400 rounded-full"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-xs text-gray-500 w-8">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          Aucun avis pour le moment. Soyez le premier !
        </p>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="border border-gray-200 rounded-xl p-4"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900">
                      {review.user?.firstName} {review.user?.lastName?.charAt(0)}.
                    </span>
                    <RatingStars rating={review.rating} size="sm" />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(review.createdAt).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
                {user && review.user && user.id === review.user.id && (
                  <button
                    type="button"
                    onClick={() => setPendingDeleteId(review.id)}
                    aria-label={`Supprimer mon avis sur ce produit`}
                    className="text-xs text-red-600 hover:text-red-700 underline"
                  >
                    Supprimer
                  </button>
                )}
              </div>
              <p className="text-gray-700 text-sm">{review.comment}</p>
            </div>
          ))}
        </div>
      )}
      <ConfirmDialog
        open={pendingDeleteId !== null}
        title="Supprimer cet avis ?"
        message="Cette action est définitive."
        busy={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setPendingDeleteId(null)}
      />
    </div>
  );
};

export default ReviewList;
