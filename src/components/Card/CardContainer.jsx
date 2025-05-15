import React from "react";
import Card from "./Card";

function CardContainer() {
  return (
    <div className="flex justify-center gap-12 px-16 py-2">
      <Card />
      <Card />
      <Card />
    </div>
  );
}

export default CardContainer;
