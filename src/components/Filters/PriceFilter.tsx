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

  return (
    <div className="flex flex-col mb-4">
      <p className="text-[16px] text-gray-900 font-light mt-5 mb-5">Prix</p>
      <RangeSlider
        className="custom-range-slider"
        min={0}
        max={500}
        defaultValue={[localRange.min, localRange.max]}
        value={[localRange.min, localRange.max]}
        onInput={handleInput}
      />
      <div className="flex justify-between">
        <div className="border border-gray-400 rounded-lg h-8 mt-4 max-w-[50%] w-[40%] flex items-center">
          <p className="pl-4 text-gray-600">$</p>
          <input
            type="number"
            value={localRange.min}
            className="outline-none px-4 text-gray-600"
            min={0}
            max={499}
            disabled
            placeholder="min"
          />
        </div>
        <div className="border border-gray-400 rounded-lg h-8 mt-4 max-w-[50%] w-[40%] flex items-center">
          <p className="pl-4 text-gray-600">$</p>
          <input
            type="number"
            value={localRange.max}
            className="outline-none px-4 text-gray-600"
            min={0}
            max={500}
            disabled
            placeholder="max"
          />
        </div>
      </div>
    </div>
  );
};

export default PriceFilter;
