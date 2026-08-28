import React from "react";

interface LeftarrowProps {
  className?: string;
}

function Leftarrow({ className }: LeftarrowProps) {
  return (
    <div className={`h-7 w-7 flex items-center justify-center rounded-full bg-gray-900 hover:bg-gray-600 hover:cursor-pointer ${className || ""}`}>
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
  );
}

export default Leftarrow;
