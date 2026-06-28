import React, { useState } from "react";
import "./App.css";
import BirthdayFinder from "./BirthdayFinder";
import GuessMaster from "./GuessMaster";
import Target45 from "./Target45";
import FavoriteColor from "./FavoriteColor";

function App() {
  const [activeSection, setActiveSection] = useState("");

  const renderContent = () => {
    switch (activeSection) {
      case "abstract":
        return (
          <div>
            <h2>Abstract</h2>
            <p>
              PLAYHUB is a logical gaming web application built using React.
              It contains four interactive modules.
            </p>
          </div>
        );

      case "guide":
        return (
          <div>
            <h2>Guide</h2>
            <p>Guide Name: Sadana Madam</p>
          </div>
        );

      case "team":
        return (
          <div>
            <h2>Team Members</h2>
            <p>Member 1: Harshath</p>
            <p>Member 2: Shiva Prasad Reddy</p>
            <p>Member 3: Sriram</p>
          </div>
        );

      case "module1":
        return <BirthdayFinder />;

      case "module2":
        return <GuessMaster />;

      case "module3":
        return <Target45 />;

      case "module4":
        return <FavoriteColor />;

      default:
        return (
          <img
            src={`${process.env.PUBLIC_URL}/logofinal.webp`}
            alt="PlayHub"
            style={{
              width: "100vw",
              height: "100vh",
              objectFit: "cover",
              display: "block",
            }}
          />
        );
    }
  };

  return (
    <div>
      <header className="header">
        <h1>PLAYHUB</h1>
      </header>

      <nav className="navbar">
        <button onClick={() => setActiveSection("abstract")}>
          Abstract
        </button>

        <button onClick={() => setActiveSection("guide")}>
          Guide
        </button>

        <button onClick={() => setActiveSection("team")}>
          Team Members
        </button>
      </nav>

      <div className="container">
        <div className="sidebar">
          <button onClick={() => setActiveSection("module1")}>
            Birthday Predictor
          </button>

          <button onClick={() => setActiveSection("module2")}>
            GuessMaster
          </button>

          <button onClick={() => setActiveSection("module3")}>
            Target45
          </button>

          <button onClick={() => setActiveSection("module4")}>
            Favorite Finder
          </button>
        </div>

        <div className="content">{renderContent()}</div>
      </div>
    </div>
  );
}

export default App;