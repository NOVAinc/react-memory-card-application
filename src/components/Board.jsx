import { useState, useEffect } from "react";
import Search from "./Search";
import Card from "./Card";

function shuffleArray(data) {
  data.forEach((item) => {
    item.order = Math.random() * 12;
  });

  console.log("Unordered data: ");
  console.log(data);
  const newData = [...data];

  newData.sort((a, b) => a.order - b.order);

  console.log("Ordered data: ");
  console.log(newData);

  return newData;
}

export default function Board({}) {
  function restartData(data) {
    const newData = [...data];

    newData.forEach((entry) => (entry.isClicked = false));

    setData(newData);
  }

  function handleCardClick(id) {
    console.log("Current array: ");
    console.table(data);

    // Mark the correct card as clicked
    data.forEach((entry) => {
      if (entry.id === id) {
        if (entry.isClicked === true) {
          setCurrentScore(0);
          restartData(data);
        } else {
          entry.isClicked = true;
          setCurrentScore(currentScore + 1);
          if (currentScore >= bestScore) {
            setBestScore(currentScore + 1);
          }
        }
      }
      return entry;
    });

    setData(shuffleArray(data));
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

    setBestScore(0);
    setCurrentScore(0);
    async function fetchImages() {
      if (query) {
        try {
          const response = await fetch(
            `${URL}?` + `api_key=${API_KEY}` + `&q=${query}` + `&limit=${LIMIT}`
          );

          if (response.ok) {
            const data = await response.json();
            const result = data.data.map((entry) => {
              entry.isClicked = false;
              return entry;
            });
            setData(result);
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
                onClick={handleCardClick}
              ></Card>
            );
          })}
      </div>
    </div>
  );
}
