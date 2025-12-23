import { useState, useEffect } from "react";
import Search from "./Search";
import Card from "./Card";

export default function Board({}) {
  function handleCardClick() {
    // TODO
  }

  function handleQueryClick(e) {
    e.preventDefault();

    let field = document.getElementById("query");

    setQuery(field.value);
  }

  const [query, setQuery] = useState("");
  const [maxScore, setMaxScore] = useState(0);
  const [currentScore, setCurrentScore] = useState(0);

  useEffect(() => {
    const API_KEY = "gPx5h1Fj8h3d1FuigDTxFlYDI0fW0VtU";
    const URL = "api.giphy.com/v1/gifs/search";
    const LIMIT = "12";

    {
      try {
        const request = fetch(
          `${URL}?` + `api_key=${API_KEY}` + `&q=${query}` + `&limit=${LIMIT}`
        );

        if (request.status != 200) {
          console.log(request.status);
        }
      } catch (e) {
        console.log(e);
      }
    }
  }, [query]);

  return (
    <div className="board-container">
      <h1>Memory Game</h1>
      <Search onClick={handleQueryClick}></Search>
      <p>Try not to click the same card twice</p>
      <h3>Max score: {maxScore}</h3>
      <h3>Current score: {currentScore}</h3>
      <div className="cards">
        {/* {data.map((character) => {
          return (
            <Card
              key={character.id}
              id={character.id}
              name={character.name}
              imgSrc={
                "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExbjlqM3NnaXRoc3pvcDZsMTBpdXVrNXgzcGt0NmZsNGZ0YmloaHJ6YiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/jEirVKZl0JytW/giphy.gif"
              }
            ></Card>
          );
        })} */}
      </div>
    </div>
  );
}
