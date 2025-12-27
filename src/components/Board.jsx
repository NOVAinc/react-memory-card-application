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

  const [data, setData] = useState([]);
  const [query, setQuery] = useState("");
  const [bestScore, setBestScore] = useState(0);
  const [currentScore, setCurrentScore] = useState(0);

  useEffect(() => {
    const API_KEY = "gPx5h1Fj8h3d1FuigDTxFlYDI0fW0VtU";
    const URL = "https://api.giphy.com/v1/gifs/search";
    const LIMIT = "12";

    async function fetchImages() {
      if (query) {
        try {
          const response = await fetch(
            `${URL}?` + `api_key=${API_KEY}` + `&q=${query}` + `&limit=${LIMIT}`
          );

          if (response.ok) {
            console.log(response);
            const result = await response.json();
            console.log(result);
            setData(result.data);
          } else {
            console.log(response.status);
          }
        } catch (e) {
          console.log(e);
        }
      }
    }

    fetchImages();
  }, [query]);

  return (
    <div className="board-container">
      <h1>Memory Game</h1>
      <Search onClick={handleQueryClick}></Search>
      <p>Try not to click the same card twice</p>
      <h3>Best score: {bestScore}</h3>
      <h3>Current score: {currentScore}/12</h3>
      <div className="cards">
        {data &&
          data.map((image) => {
            return (
              <Card
                key={image.id}
                id={image.id}
                name={image.title}
                imgSrc={image.images.downsized.url}
              ></Card>
            );
          })}
      </div>
    </div>
  );
}
