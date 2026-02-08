import React from "react";

const Card = ({ variant = "primary" }) => {
  return <div className={`card card-${variant}`}>{/* Card content */}</div>;
};

export default Card;
