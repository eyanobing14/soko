import React, { useMemo } from "react";
import Navigation from "../../navigation/Navigation";
import FilterIcon from "../../common/FilterIcon";
import content from "../../../data/content.json";
import Categories from "../../Filters/Categories";
import PriceFilter from "../../Filters/PriceFilter";
import ColorsFilter from "../../Filters/ColorsFilter";
import SizeFilter from "../../Filters/SizeFilter";
const categories = content?.categories;

function ProductListPage({ categoryType }) {
  const categoryContent = useMemo(() => {
    return categories?.find((category) => category.type === categoryType);
  }, [categoryType]);

  return (
    <div>
      <div className="flex pt-2 px-10 gap-8">
        <div className="w-1/4 p-4 flex flex-col gap-4 border-[2px] border-gray-200 rounded-2xl ">
          {/* Filters */}
          <div className="flex justify-between">
            <p className="text-gray-600">Filtre</p>
            <FilterIcon />
          </div>
          <div className="flex flex-col ">
            {/* Categories*/}
            <p className="text-gray-900 mt-5 mb-2 font-light ">Categories</p>
            <Categories types={categoryContent?.types} />
            <hr className="text-gray-300 mt-2 " />
            {/* Price Filter */}
            <PriceFilter />
            <hr className="text-gray-300 " />
            {/* Colors Filter */}
            <ColorsFilter colors={categoryContent?.meta_data?.colors} />
            <hr className="text-gray-300 " />
            {/* Size Filter */}
            <SizeFilter sizes={categoryContent?.meta_data?.sizes} />
          </div>
        </div>
        <div className="w-3/4">
          {/* Product List */}
          <p className="text-gray-700 text-3xl font-light ">
            {categoryContent?.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductListPage;
