import React from "react";
import SectionHeading from "./SecrionHeading/SectionHeading";
import Card from "../Card/Card";
import CardContainer from "../Card/CardContainer";

function Nouveau() {
  return (
    <>
      <SectionHeading
        title={"Nouveautés"}
        ctaText={
          "Ne manquez pas les nouveautés qui pourraient devenir vos prochains coups de cœur !"
        }
      />
      <CardContainer />
    </>
  );
}

export default Nouveau;
