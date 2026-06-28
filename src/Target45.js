import React, { useState } from "react";
import "./Target45.css";

function Target45() {
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [userDice, setUserDice] = useState("one.png");
  const [computerDice, setComputerDice] = useState("one.png");
  const [message, setMessage] = useState("");
  const [gameOver, setGameOver] = useState(false);

  const diceImages = [
    "one.png",
    "two.png",
    "three.png",
    "four.png",
    "five.png",
    "six.png",
  ];

  const rollDice = () => {
    if (gameOver) return;

    // User Roll
    const userRoll = Math.floor(Math.random() * 6);
    const newUserScore = userScore + (userRoll + 1);

    setUserDice(diceImages[userRoll]);
    setUserScore(newUserScore);

    if (newUserScore >= 45) {
      setMessage("🎉 User Wins!");
      setGameOver(true);
      return;
    }

    // Computer Roll
    const computerRoll = Math.floor(Math.random() * 6);
    const newComputerScore = computerScore + (computerRoll + 1);

    setComputerDice(diceImages[computerRoll]);
    setComputerScore(newComputerScore);

    if (newComputerScore >= 45) {
      setMessage("💻 Computer Wins!");
      setGameOver(true);
    }
  };

  const playAgain = () => {
    setUserScore(0);
    setComputerScore(0);
    setUserDice("one.png");
    setComputerDice("one.png");
    setMessage("");
    setGameOver(false);
  };

  return (
    <div className="game-container">
      <h2 className="title">🎯 Target 45</h2>

      <div className="players">
        {/* User */}
        <div className="player-box">
          <h3>User</h3>

          <img
            src={`${process.env.PUBLIC_URL}/${userDice}`}
            alt="User Dice"
            className="dice"
            onClick={rollDice}
          />

          <p className="score">Score: {userScore}</p>
        </div>

        {/* Computer */}
        <div className="player-box">
          <h3>Computer</h3>

          <img
            src={`${process.env.PUBLIC_URL}/${computerDice}`}
            alt="Computer Dice"
            className="dice"
          />

          <p className="score">Score: {computerScore}</p>
        </div>
      </div>

      <h3 className="message">{message}</h3>

      {gameOver && (
        <button className="play-btn" onClick={playAgain}>
          🔄 Play Again
        </button>
      )}
    </div>
  );
}

export default Target45;