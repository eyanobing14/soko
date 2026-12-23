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

const SECTION_PATHS: Record<string, string> = {
  "collection homme": "/men",
  "collection femme": "/womens",
  "collection enfants": "/enfants",
  homme: "/men",
  femme: "/womens",
  enfants: "/enfants",
};

const Category = ({ title, data }: CategoryProps) => {
  const sectionPath =
    SECTION_PATHS[title.trim().toLowerCase()] ??
    (title.toLowerCase().includes("homme")
      ? "/men"
      : title.toLowerCase().includes("femme")
        ? "/womens"
        : title.toLowerCase().includes("enfant")
          ? "/enfants"
          : undefined);

  return (
    <>
      <SectionHeading title={title} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-8 -mt-4 py-4 gap-4 px-4 sm:px-8 lg:px-16">
        {data?.map((item, index) => (
          <Card
            key={index}
            imagePath={item.image}
            title={item.title}
            description={item.description}
            to={sectionPath}
          />
        ))}
      </div>
    </>
  );
};

export default Category;
