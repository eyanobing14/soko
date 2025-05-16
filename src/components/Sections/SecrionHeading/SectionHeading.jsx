import React from "react";

function SectionHeading({ title, ctaText }) {
  return (
    <div className="flex flex-col justify-between gap-1 px-16 py-8 items-start">
      <p className="text-8xl font-semibold space-x-0.5 text-gray-400">
        {title}
      </p>
      <p className="text text-gray-400 font-light leading-tight ">{ctaText}</p>
    </div>
  );
}

export default SectionHeading;
