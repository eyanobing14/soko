import React from "react";
import SvgStarIcon from "../common/SvgStarIcon";
import { SvgEmptyStar } from "../common/SvgEmptyStar";

const Rating = ({ rating }) => {
  const stars = Array.from({ length: 5 }, (_, index) => {
    const starValue = index + 1;
    return (
      <span key={index}>
        {starValue <= rating ? <SvgStarIcon /> : <SvgEmptyStar />}
      </span>
    );
  });

  return (
    <div className="flex items-center mt-2.5 mb-5">
      {stars}
      <span className="bg-pink-100 text-pink-800 text-xs font-semibold px-2.5 py-0.5 rounded ml-3">
        {rating}
      </span>
    </div>
  );
};

export default Rating;
