import React from "react";
import SectionHeading from "../SecrionHeading/SectionHeading";
import Card from "../../Card/Card";
import Jeans from "../../../assets/img/jeans.jpg";

const Category = ({ title, data }) => {
  return (
    <>
      <SectionHeading title={title} />
      <div className="grid grid-cols-3 mb-8 mt-[-16px] py-4 gap-4 px-16">
        {data &&
          data.map((item, index) => {
            return (
              <Card
                key={index}
                imagePath={item?.image}
                title={item?.title}
                description={item?.description}
              />
            );
          })}
      </div>
    </>
  );
};

export default Category;
