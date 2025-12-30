import { useState } from "react";

export default function Card({ id, name, imgSrc, onClick }) {
  return (
    <div id={id} className="card-container" onClick={() => onClick(id)}>
      <img src={imgSrc} alt="" className="card-picture" />
      <div className="card-name-wrapper">
        <p className="card-name">{name ? name : "picture"}</p>
      </div>
    </div>
  );
}
