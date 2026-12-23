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
      className="btn-pill btn-pill-outline"
    >
      <span className="btn-pill-icon">
        <IconCart className="w-4 h-4" />
      </span>
      {ctaText}
    </button>
  );
}

export default AddToCartBtn;
