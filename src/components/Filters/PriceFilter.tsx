import React, { useState, useEffect } from "react";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
import "./PriceFilter.css";

interface PriceRange {
  min: number;
  max: number;
}

interface PriceFilterProps {
  range?: PriceRange;
  onChange?: (range: PriceRange) => void;
}

const PriceFilter = ({ range = { min: 10, max: 250 }, onChange }: PriceFilterProps) => {
  const [localRange, setLocalRange] = useState(range);

  useEffect(() => {
    setLocalRange(range);
  }, [range]);

  const handleInput = (values: number[]) => {
    const newRange = { min: values[0], max: values[1] };
    setLocalRange(newRange);
    onChange?.(newRange);
  };

  const updateBound = (field: "min" | "max", rawValue: string) => {
    const parsed = Number(rawValue);
    if (!Number.isFinite(parsed)) return;
    const clamped = Math.min(500, Math.max(0, parsed));
    const next =
      field === "min"
        ? { min: Math.min(clamped, localRange.max), max: localRange.max }
        : { min: localRange.min, max: Math.max(clamped, localRange.min) };
    setLocalRange(next);
    onChange?.(next);
  };

  return (
    <div className="flex flex-col mb-4">
      <p className="text-base text-gray-900 font-light mt-5 mb-5">Prix</p>
      <RangeSlider
        className="custom-range-slider"
        min={0}
        max={500}
        defaultValue={[localRange.min, localRange.max]}
        value={[localRange.min, localRange.max]}
        onInput={handleInput}
      />
      <div className="flex justify-between gap-2">
        <div className="border border-gray-400 rounded-lg min-h-11 mt-4 w-2/5 flex items-center">
          <label htmlFor="price-min" className="sr-only">
            Prix minimum
          </label>
          <span className="pl-4 text-gray-600" aria-hidden="true">
            $
          </span>
          <input
            id="price-min"
            name="price-min"
            type="number"
            inputMode="numeric"
            value={localRange.min}
            onChange={(e) => updateBound("min", e.target.value)}
            className="h-11 w-full min-w-0  px-2 text-gray-600"
            min={0}
            max={500}
          />
        </div>
        <div className="border border-gray-400 rounded-lg min-h-11 mt-4 w-2/5 flex items-center">
          <label htmlFor="price-max" className="sr-only">
            Prix maximum
          </label>
          <span className="pl-4 text-gray-600" aria-hidden="true">
            $
          </span>
          <input
            id="price-max"
            name="price-max"
            type="number"
            inputMode="numeric"
            value={localRange.max}
            onChange={(e) => updateBound("max", e.target.value)}
            className="h-11 w-full min-w-0  px-2 text-gray-600"
            min={0}
            max={500}
          />
        </div>
      </div>
    </div>
  );
};

export default PriceFilter;
