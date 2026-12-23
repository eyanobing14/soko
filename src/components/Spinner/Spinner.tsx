import React from "react";

const Spinner = () => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-gray-100/75"
      role="status"
      aria-live="polite"
    >
      <span
        className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-gray-900"
        aria-hidden="true"
      />
      <span className="sr-only">Chargement...</span>
    </div>
  );
};

export default Spinner;
