import React from "react";

interface SectionHeadingProps {
  title: string;
  ctaText?: string;
}

function SectionHeading({ title, ctaText }: SectionHeadingProps) {
  return (
    <div className="flex flex-col justify-between gap-1 px-16 py-8 items-start">
      <p className="text-6xl font-light space-x-0.5 text-gray-900 tracking-[-4px]">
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
