import { useState } from "react";

export default function Card({ id, name, imgSrc, onClick }) {
  const [visited, setVisited] = useState(false);

  return (
    <div id={id} className="card-container" onClick={onClick}>
      <img src={imgSrc} alt="" className="card-picture" />
      <div className="card-name-wrapper">
        <p className="card-name">{name ? name : "card"}</p>
      </div>
    </div>
  );
}
