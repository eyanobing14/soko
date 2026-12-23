import React from "react";

interface LeftarrowProps {
  className?: string;
}

function Leftarrow({ className }: LeftarrowProps) {
  return (
    <div
      aria-hidden="true"
      className={`btn-pill-icon ${className || ""}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="#fff"
        className="size-5"
        aria-hidden="true"
        focusable="false"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
        />
      </svg>
    </div>
  );
}

export default Leftarrow;
