import React from "react";
import { useLoaderData, useParams } from "react-router-dom";

function ProductDetails() {
  const { product } = useLoaderData();

  return (
    <div className="px-10 flex flex-col md:flex-row py-5">
      <div className="w-[100%] lg:w-[50%] md:w-[40%]">hi</div>
      <div className="w-[60%] lg:w-">hi</div>
    </div>
  );
}

export default ProductDetails;
