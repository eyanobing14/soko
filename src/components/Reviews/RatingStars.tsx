import React from "react";

interface RatingStarsProps {
  rating: number;
  maxRating?: number;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onChange?: (rating: number) => void;
}

const STAR_PATH =
  "M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z";

const RatingStars = ({
  rating,
  maxRating = 5,
  size = "md",
  interactive = false,
  onChange,
}: RatingStarsProps) => {
  const sizeClasses = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-6 h-6",
  };

  const handleClick = (value: number) => {
    if (interactive && onChange) {
      onChange(value);
    }
  };

  return (
    <div
      className="flex items-center gap-0.5"
      role={interactive ? "group" : "img"}
      aria-label={
        interactive
          ? "Choisir une note"
          : `Note ${Number(rating.toFixed(1))} sur ${maxRating}`
      }
    >
      {Array.from({ length: maxRating }, (_, index) => {
        const starValue = index + 1;
        const fillPercent = Math.round(
          Math.max(0, Math.min(1, rating - index)) * 100
        );

        if (interactive) {
          const isFilled = starValue <= rating;
          return (
            <button
              key={index}
              type="button"
              onClick={() => handleClick(starValue)}
              aria-label={`${starValue} étoile${starValue > 1 ? "s" : ""}`}
              aria-pressed={rating === starValue}
              className="inline-flex h-11 w-11 items-center justify-center cursor-pointer hover:scale-110 transition-transform"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill={isFilled ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth={isFilled ? 0 : 1.5}
                aria-hidden="true"
                focusable="false"
                className={`${sizeClasses[size]} ${
                  isFilled ? "text-yellow-400" : "text-gray-300"
                }`}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={STAR_PATH}
                />
              </svg>
            </button>
          );
        }

        return (
          <span
            key={index}
            aria-hidden="true"
            className={`relative inline-flex shrink-0 ${sizeClasses[size]}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className={`${sizeClasses[size]} text-gray-300`}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={STAR_PATH}
              />
            </svg>
            {fillPercent > 0 && (
              <span
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${fillPercent}%` }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className={`${sizeClasses[size]} max-w-none text-yellow-400`}
                >
                  <path d={STAR_PATH} />
                </svg>
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
};

export default RatingStars;
