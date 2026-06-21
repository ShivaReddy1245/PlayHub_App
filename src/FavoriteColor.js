import React, { useState } from "react";
import "./FavoriteColor.css";

// Menu colors with binary code (1 = present in table, 0 = absent)
const menuColors = [
  { name: "Red", code: "100111" },    
  { name: "Green", code: "011001" },  
  { name: "Yellow", code: "001110" }, 
  { name: "Blue", code: "111001" },   // tables 1,2,3,6
  { name: "Orange", code: "100011" }, 
  { name: "Purple", code: "111000" }, 
  { name: "Pink", code: "101001" },   
  { name: "Brown", code: "001001" },  
  { name: "Gray", code: "100001" },   
  { name: "Black", code: "000001" }   
];

// Extra colors to fill tables (non-menu)
const extraColors = [
  "Cyan", "Magenta", "Teal", "Lime", "Maroon",
  "Navy", "Olive", "Silver", "Gold", "Beige"
];

// Generate tables based on color codes + extra colors
const generateTables = () => {
  const tables = [];

  for (let t = 0; t < 6; t++) {

    const tableColors = menuColors
      .filter(c => c.code[t] === "1")
      .map(c => c.name);

    // Fill table with random extra colors until 10 colors
    while (tableColors.length < 10) {
      const randExtra =
        extraColors[Math.floor(Math.random() * extraColors.length)];

      if (!tableColors.includes(randExtra)) {
        tableColors.push(randExtra);
      }
    }

    // Shuffle colors
    tableColors.sort(() => Math.random() - 0.5);

    tables.push(tableColors);
  }

  return tables;
};

function FavoriteColor() {

  const [currentTable, setCurrentTable] = useState(0);
  const [tables] = useState(generateTables());
  const [userInput, setUserInput] = useState([]);
  const [favorite, setFavorite] = useState("");

  // Yes / No button logic
  const handleChoice = (choice) => {

    const newInput = [...userInput, choice];
    setUserInput(newInput);

    if (currentTable < 6) {
      setCurrentTable(currentTable + 1);
    }

    if (newInput.length === 6) {

      const inputCode = newInput.join("");

      const color = menuColors.find(c => c.code === inputCode);

      setFavorite(color ? color.name : "Unknown");
    }
  };

  // Restart game
  const playAgain = () => {
    setCurrentTable(0);
    setUserInput([]);
    setFavorite("");
  };

  if (favorite) {
    return (
      <div className="favorite-container">
        <h2>🎨 Your Favorite Color is:</h2>
        <h1 style={{ color: favorite.toLowerCase() }}>
          {favorite}
        </h1>
        <button onClick={playAgain}>🔄 Play Again</button>
      </div>
    );
  }

  return (
    <div className="favorite-container">

      {/* MENU CARD */}
      {currentTable === 0 && (
        <>
          <h2>Menu Colors - Pick One in your mind</h2>

          <div className="menu-colors">
            {menuColors.map(c => (
              <div
                key={c.name}
                className="menu-color-box"
                style={{ backgroundColor: c.name.toLowerCase() }}
              >
                {c.name}
              </div>
            ))}
          </div>

          <p>Remember your favorite color, then click Next!</p>

          <button onClick={() => setCurrentTable(1)}>
            ➡️ Next
          </button>
        </>
      )}

      {/* TABLES */}
      {currentTable > 0 && currentTable <= 6 && (
        <>
          <h2>Table {currentTable}</h2>

          <div className="table-colors">
            {tables[currentTable - 1].map(color => (
              <div
                key={color}
                className="table-color-box"
                style={{ backgroundColor: color.toLowerCase() }}
              >
                {color}
              </div>
            ))}
          </div>

          <p>Is your favorite color in this table?</p>

          <button onClick={() => handleChoice(1)}>Yes</button>
          <button onClick={() => handleChoice(0)}>No</button>
        </>
      )}

    </div>
  );
}

export default FavoriteColor;