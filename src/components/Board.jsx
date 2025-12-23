import { useState, useEffect } from "react";
import data from "../data/data";
import Card from "./Card";

export default function Board({}) {
  {
    useEffect(() => {
      async function test() {
        try {
          let response = await fetch(
            "api.giphy.com/v1/gifs/OHAokeoflaHpC?api_key=gPx5h1Fj8h3d1FuigDTxFlYDI0fW0VtU"
          );
          if (!response.ok) {
            throw new Error(response.status);
          }

          // let result = await response.json();

          console.log(response);
        } catch (error) {
          console.log(error.message);
        }
      }

      test();
    }, [data]);
  }
  function handleCardClick() {
    visited ? setCurrentScore(0) : null;
  }

  const [maxScore, setMaxScore] = useState(0);
  const [currentScore, setCurrentScore] = useState(0);

  return (
    <div className="board-container">
      <h1>Memory Game</h1>
      <p>Try not to click the same card twice</p>
      <h3>Max score: {maxScore}</h3>
      <h3>Current score: {currentScore}</h3>
      {data.map((character) => {
        return (
          <Card
            key={character.id}
            id={character.id}
            name={character.name}
          ></Card>
        );
      })}
    </div>
  );
}
