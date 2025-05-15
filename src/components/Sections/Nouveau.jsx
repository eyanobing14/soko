import React from "react";
import SectionHeading from "./SecrionHeading/SectionHeading";
import Card from "../Card/Card";
import Jeans from "../../assets/img/jeans.jpg";
import Carousel from "react-multi-carousel"; // Add this import
import "react-multi-carousel/lib/styles.css";
import { responsive } from "../../utils/Section.constants";

const items = [
  {
    title: "produit 1",
    imagePath: Jeans,
  },
  {
    title: "produit 2",
    imagePath: Jeans,
  },
  {
    title: "produit 3",
    imagePath: Jeans,
  },
  {
    title: "produit 4",
    imagePath: Jeans,
  },
  {
    title: "produit 5",
    imagePath: Jeans,
  },
  {
    title: "produit 6",
    imagePath: Jeans,
  },
];

function Nouveau() {
  return (
    <>
      <SectionHeading
        title={"Nouveautés"}
        ctaText={
          "Ne manquez pas les nouveautés qui pourraient devenir vos prochains coups de cœur !"
        }
      />
      <div className="px-16">
        <Carousel
          responsive={responsive}
          infinite={true}
          autoPlay={false}
          swipeable={true}
          draggable={true}
          partialVisible={false}
          showDots={true}
          className="py-4"
          itemClass="px-4"
          containerClass="carousel-container"
          dotListClass="custom-dot-list-style"
          renderDotsOutside={true}
          customTransition="transform 500ms ease-in-out"
        >
          {items.map((item, index) => (
            <Card key={index} title={item.title} imagePath={item.imagePath} />
          ))}
        </Carousel>
      </div>
    </>
  );
}

export default Nouveau;
