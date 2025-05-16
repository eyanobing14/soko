import React from "react";

function Leftarrow() {
  return (
    <div className="h-7 w-7 flex items-center justify-center rounded-full bg-gray-500  hover:bg-gray-700 hover:cursor-pointer">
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
  );
}

export default Leftarrow;
