import React from "react";

interface SectionHeadingProps {
  title: string;
  ctaText?: string;
}

function SectionHeading({ title, ctaText }: SectionHeadingProps) {
  return (
    <div className="flex flex-col justify-between gap-1 px-4 sm:px-8 lg:px-16 py-6 sm:py-8 items-start">
      <p className="text-4xl sm:text-5xl lg:text-6xl font-light space-x-0.5 text-gray-900 tracking-[-1px] sm:tracking-[-2px] lg:tracking-[-4px]">
        {title}
      </p>
      {ctaText && (
        <p className="text text-gray-600 font-light leading-tight tracking-[0.4px]">
          {ctaText}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
