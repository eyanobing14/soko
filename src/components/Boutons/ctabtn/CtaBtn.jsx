import React from "react";

function CtaBtn({ ctaText }) {
  return (
    <button className="pl-2 pr-6 py-2 border-2 border-gray-300 text-gray-700 rounded-3xl flex items-center gap-2 hover:border-gray-800 active:border-gray-800 hover:cursor-pointer">
      <div className="h-7 w-7 flex items-center justify-center rounded-full bg-gray-700">
        {/* Placeholder for SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="#fff"
          class="size-5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
          />
        </svg>
      </div>
      {ctaText}
    </button>
  );
}

export default CtaBtn;
