import React from "react";

interface CtaBtnProps {
  ctaText: string;
  onClick?: () => void;
}

function CtaBtn({ ctaText, onClick }: CtaBtnProps) {
  return (
    <button
      type="submit"
      onClick={onClick}
      className="pl-2 pr-6 py-2 border-2 border-gray-300 text-gray-700 rounded-3xl flex items-center gap-2 hover:border-pink-700 active:border-pink-700 hover:cursor-pointer"
    >
      <div className="h-7 w-7 flex items-center justify-center rounded-full bg-gray-900 hover:bg-gray-500">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="#fff"
          className="size-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
          />
        </svg>
      </div>
      {ctaText}
    </button>
  );
}

export default CtaBtn;
