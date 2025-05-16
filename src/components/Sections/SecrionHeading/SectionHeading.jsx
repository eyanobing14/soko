import React from "react";

function SectionHeading({ title, ctaText }) {
  return (
    <div className="flex flex-col justify-between gap-1 px-16 py-8 items-start">
      <p className="text-8xl font-semibold space-x-0.5 text-gray-600 tracking-[-2px]">
        {title}
      </p>
      <p className="text text-gray-600 font-light leading-tight tracking-[0.4px] ">
        {ctaText}
      </p>
    </div>
  );
}

export default SectionHeading;
