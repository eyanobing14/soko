import React from "react";
import { IconCheck } from "./Icons";

interface StepsProps {
  steps: string[];
  current: number;
}

function Steps({ steps, current }: StepsProps) {
  return (
    <ol className="flex flex-wrap items-center gap-2 mb-6" aria-label="Étapes">
      {steps.map((label, index) => {
        const isDone = index < current;
        const isCurrent = index === current;
        return (
          <li key={label} className="flex items-center gap-2">
            <span
              className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-medium border ${
                isCurrent
                  ? "bg-black text-white border-black"
                  : isDone
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-600 border-gray-300"
              }`}
              aria-current={isCurrent ? "step" : undefined}
            >
              {isDone ? <IconCheck className="w-3.5 h-3.5" /> : index + 1}
            </span>
            <span
              className={`text-sm ${
                isCurrent ? "text-gray-900 font-medium" : "text-gray-600"
              } ${isCurrent ? "" : "sr-only sm:not-sr-only"}`}
            >
              {label}
            </span>
            {index < steps.length - 1 && (
              <span className="w-5 h-px bg-gray-300 mx-1" aria-hidden="true" />
            )}
          </li>
        );
      })}
    </ol>
  );
}

export default Steps;
