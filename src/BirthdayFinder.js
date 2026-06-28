import React, { useState } from "react";
import "./BirthdayFinder.css";

function BirthdayFinder() {
  const [finalInput, setFinalInput] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [birthdayText, setBirthdayText] = useState("");

  const calculateBirthday = () => {
    const userFinal = Number(finalInput);

    if (!userFinal) {
      alert("Please enter the final number!");
      return;
    }

    const day = (userFinal % 100) - 50;
    const month = Math.floor(userFinal / 100) - 2;

    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    setBirthdayText(`🎉 Day: ${day}, Month: ${months[month - 1]}`);
    setShowResult(true);
  };

  const resetGame = () => {
    setFinalInput("");
    setBirthdayText("");
    setShowResult(false);
  };

  return (
    <div
      className="birthday-page"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}/birthday.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      }}
    >
      <div className="title">
        <h1>
          <i>🎂 I will guess your birthday</i>
        </h1>

        <img
          src={`${process.env.PUBLIC_URL}/mathemoji.jpg`}
          alt="Math Emoji"
        />
      </div>

      {!showResult ? (
        <div className="rect-box">
          <p style={{ color: "red" }}>
            Follow these steps carefully:
          </p>

          <ol>
            <li>Take the number of the month you were born.</li>
            <li>Double it.</li>
            <li>Add 5.</li>
            <li>Multiply the result by 50.</li>
            <li>Add your birth date.</li>
          </ol>

          <p style={{ color: "blue" }}>
            Enter the final number:
          </p>

          <input
            type="number"
            placeholder="Enter final number"
            value={finalInput}
            onChange={(e) => setFinalInput(e.target.value)}
          />

          <button className="submit-btn" onClick={calculateBirthday}>
            Submit
          </button>
        </div>
      ) : (
        <div className="rect-box">
          <h2>🎉 Your Birthday is:</h2>

          <p id="birthdayDisplay">{birthdayText}</p>

          <button className="reset-btn" onClick={resetGame}>
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}

export default BirthdayFinder;