import React from "react";

interface AddToCartBtnProps {
  ctaText: string;
  onClick?: () => void;
  disabled?: boolean;
}

function AddToCartBtn({ ctaText, onClick, disabled = false }: AddToCartBtnProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="pl-2 pr-6 py-2 border-2 border-gray-300 text-gray-700 rounded-3xl flex items-center gap-2 hover:border-pink-700 active:border-pink-700 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <div className="h-7 w-7 flex items-center justify-center rounded-full bg-gray-900 hover:bg-gray-500">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="size-4"
        >
          <path
            stroke="#fff"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
          />
        </svg>
      </div>
      {ctaText}
    </button>
  );
}

export default AddToCartBtn;
