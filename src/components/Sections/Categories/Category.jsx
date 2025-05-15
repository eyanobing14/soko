import React from "react";
import SectionHeading from "../SecrionHeading/SectionHeading";
import Card from "../../Card/Card";

function Category({ title, data }) {
  // Fixed props destructuring
  return (
    <>
      <SectionHeading title={title} />
      <div className="flex flex-wrap gap-4 px-16">
        {data &&
          data.map((item, index) => (
            <Card
              key={index}
              title={item?.title}
              description={item?.description}
              imagePath={item?.image}
            />
          ))}
      </div>
    </>
  );
}

export default Category;
