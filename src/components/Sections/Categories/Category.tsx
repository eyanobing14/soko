import React from "react";
import SectionHeading from "../SecrionHeading/SectionHeading";
import Card from "../../Card/Card";

interface CategoryItem {
  image: string;
  title: string;
  description: string;
}

interface CategoryProps {
  title: string;
  data: CategoryItem[];
}

const Category = ({ title, data }: CategoryProps) => {
  return (
    <>
      <SectionHeading title={title} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-8 mt-[-16px] py-4 gap-4 px-4 sm:px-8 lg:px-16">
        {data?.map((item, index) => (
          <Card
            key={index}
            imagePath={item.image}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </>
  );
};

export default Category;
