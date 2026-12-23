import React from "react";

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry: () => void;
}

function ErrorState({
  title = "Impossible de charger les données",
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-200 bg-red-50 px-6 py-8 text-center"
    >
      <p className="text-lg font-medium text-gray-900">{title}</p>
      <p className="mt-1 text-sm text-gray-600">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800"
      >
        Réessayer
      </button>
    </div>
  );
}

export default ErrorState;
