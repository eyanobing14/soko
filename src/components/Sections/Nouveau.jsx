import React from "react";
import SectionHeading from "./SecrionHeading/SectionHeading";
import Card from "../Card/Card";
import Jeans from "../../assets/img/jee.jpeg";
import Shirt from "../../assets/img/Shirt.jpg";
import Robe from "../../assets/img/dresses.jpg";
import Chemises from "../../assets/img/shirts.jpg";
import Sport from "../../assets/img/Sportifs.jpg";
import Jogger from "../../assets/img/joggers.jpg";
import Carousel from "react-multi-carousel"; // Add this import
import "react-multi-carousel/lib/styles.css";
import { responsive } from "../../utils/Section.constants";

const items = [
  {
    title: "Jeans",
    imagePath: Jeans,
  },
  {
    title: "Chemises",
    imagePath: Chemises,
  },
  {
    title: "Sportifs",
    imagePath: Sport,
  },
  {
    title: "Robes",
    imagePath: Robe,
  },
  {
    title: "Jogging",
    imagePath: Jogger,
  },
  {
    title: "T-shirts/Polos",
    imagePath: Shirt,
  },
];

function Nouveau() {
  return (
    <>
      <div className="pb-4">
        <SectionHeading
          title={"Nouveautés"}
          ctaText={
            "Ne manquez pas les nouveautés qui pourraient devenir vos prochains coups de cœur !"
          }
        />
        <div className="px-16 relative z-0 mb-8 mt-[-20px]">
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
      </div>
    </>
  );
}

export default Nouveau;
