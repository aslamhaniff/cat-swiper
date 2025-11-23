import React, { useState } from "react";
import CatSwiper from "./CatSwiper";
import "./App.css";

function App() {
  const [likedCats, setLikedCats] = useState([]);

  const handleLike = (cat) => {
    setLikedCats([...likedCats, cat]);
  };

  return (
    <div className="App">
      <h1>Find Your Favourite Kitty</h1>
      <CatSwiper onLike={handleLike} />
      {likedCats.length > 0 && (
        <div className="summary">
          <h2>You liked {likedCats.length} cats!</h2>
          <div className="liked-cats">
            {likedCats.map((cat, index) => (
              <img key={index} src={cat} alt={`liked cat ${index}`} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
