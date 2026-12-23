import React from "react";
import { IconCart } from "@/components/ui/Icons";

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
      <span className="h-7 w-7 flex items-center justify-center rounded-full bg-gray-900 text-white">
        <IconCart className="w-4 h-4" />
      </span>
      {ctaText}
    </button>
  );
}

export default AddToCartBtn;
