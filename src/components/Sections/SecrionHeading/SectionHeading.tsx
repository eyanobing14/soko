import React from "react";

interface SectionHeadingProps {
  title: string;
  ctaText?: string;
}

function SectionHeading({ title, ctaText }: SectionHeadingProps) {
  return (
    <div className="flex flex-col justify-between gap-1 px-4 sm:px-8 lg:px-16 py-6 sm:py-8 items-start">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-gray-900 tracking-[-0.03em] sm:tracking-[-0.035em] lg:tracking-[-0.05em]">
        {title}
      </h2>
      {ctaText && (
        <p className="text text-gray-600 font-light leading-tight tracking-wide">
          {ctaText}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
