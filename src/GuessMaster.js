import React, { useState, useEffect } from "react";
import "./GuessMaster.css";

function GuessMaster() {
  const [secret, setSecret] = useState(0);
  const [rounds, setRounds] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [messageColor, setMessageColor] = useState("white");
  const [result, setResult] = useState("");

  useEffect(() => {
    startGame();
  }, []);

  const startGame = () => {
    setSecret(Math.floor(Math.random() * 20) + 1);
    setRounds(0);
    setGameOver(false);
    setGuess("");
    setMessage("");
    setMessageColor("white");
    setResult("");
  };

  const checkGuess = () => {
    if (gameOver) return;

    const value = parseInt(guess);

    if (isNaN(value)) {
      setMessage("Enter a number!");
      setMessageColor("red");
      return;
    }

    if (value < 1 || value > 20) {
      setMessage("Enter a number between 1 and 20!");
      setMessageColor("red");
      return;
    }

    const newRounds = rounds + 1;
    setRounds(newRounds);

    if (value > secret) {
      setMessage("Your number is GREATER than my number!");
      setMessageColor("orange");
    } else if (value < secret) {
      setMessage("Your number is LESS than my number!");
      setMessageColor("deepskyblue");
    } else {
      setMessage("🎉 Correct!");
      setMessageColor("limegreen");

      let score = 1000 - (newRounds - 1) * 100;
      if (score < 0) score = 0;

      setResult(`Rounds: ${newRounds} | Score: ${score}`);
      setGameOver(true);
    }

    setGuess("");
  };

  return (
    <div
      className="guess-page"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}/guessmaster.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div className="box">
        <h2>🎯 GuessMaster</h2>

        <p>Guess a number between 1 and 20</p>

        <input
          type="number"
          placeholder="Enter your guess"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
        />

        <br />
        <br />

        <button onClick={checkGuess}>Submit</button>

        {gameOver && (
          <>
            <br />
            <br />
            <button className="playAgain" onClick={startGame}>
              Play Again
            </button>
          </>
        )}

        <p style={{ color: messageColor }}>{message}</p>

        <p>{result}</p>
      </div>
    </div>
  );
}

export default GuessMaster;