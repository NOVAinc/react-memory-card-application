import { useState } from "react";

export default function Card({ id, name, imgSrc, onClick }) {
  const [visited, setVisited] = useState(false);

  return (
    <div id={id} className="card-container" onClick={onClick}>
      <img src={imgSrc} alt="" className="card-picture" />
      <p className="card-name">{name}</p>
    </div>
  );
}
