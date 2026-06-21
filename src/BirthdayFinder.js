// Import React and useState hook
import React, { useState } from "react";

// Import the CSS file for styling this component
import "./BirthdayFinder.css";

// Define the BirthdayFinder component
function BirthdayFinder() {
  // State to store the user's final input number
  const [finalInput, setFinalInput] = useState("");

  // State to control whether to show the result
  const [showResult, setShowResult] = useState(false);

  // State to store the text of the calculated birthday
  const [birthdayText, setBirthdayText] = useState("");

  // Function to calculate the birthday from the input number
  const calculateBirthday = () => {
    const userFinal = Number(finalInput); // Convert input to number

    // If input is empty or invalid, show alert
    if (!userFinal) {
      alert("Please enter the final number you calculated in your mind!");
      return;
    }

    // Extract last two digits for day
    const lastTwo = userFinal % 100;
    const day = lastTwo - 50;

    // Extract remaining part to calculate month
    const remaining = Math.floor(userFinal / 100);
    const monthNumber = remaining - 2;

    // Array of month names
    const months = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ];

    // Prepare result text
    const resultText = `🎉 Day: ${day}, Month: ${months[monthNumber - 1]}`;

    // Update state with result
    setBirthdayText(resultText);
    setShowResult(true);
  };

  // Function to reset the game
  const resetGame = () => {
    setFinalInput("");
    setShowResult(false);
  };

  // Render the component
  return (
    <div
      className="birthday-page"
      style={{
        backgroundImage: "url(/birthday.jpg)", // background image
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "100vh",
        overflow: "hidden"
      }}
    >
      {/* Title section */}
      <div className="title">
        <h1><i>🎂 I will guess your birthday</i></h1>
        <img src="/mathemoji.jpg" alt="math emoji" />
      </div>

      {/* Conditional rendering: show instructions or result */}
      {!showResult ? (
        <div className="rect-box">
          <p style={{ color: "red" }}>
            Follow these steps in your mind carefully 🎉:
          </p>
          <ol>
            <li>Take the number of the month you were born.</li>
            <li>Double it.</li>
            <li>Add 5.</li>
            <li>Multiply the result by 50.</li>
            <li>Add your date of birth to the result.</li>
          </ol>

          <p style={{ color: "blue" }}>
            After finishing all steps in your mind, enter the final number below:
          </p>

          {/* Input for user to enter final number */}
          <input
            type="number"
            placeholder="Enter final number"
            value={finalInput}
            onChange={(e) => setFinalInput(e.target.value)}
          />

          {/* Submit button */}
          <button className="submit-btn" onClick={calculateBirthday}>
            Submit
          </button>
        </div>
      ) : (
        <div className="rect-box">
          <h2>🎉 Your Birthday is:</h2>
          <p id="birthdayDisplay">{birthdayText}</p>

          {/* Reset button */}
          <button className="reset-btn" onClick={resetGame}>
            Play Again!
          </button>
        </div>
      )}
    </div>
  );
}

// Export the component
export default BirthdayFinder;