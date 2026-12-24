import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [showGreeting, setShowGreeting] = useState(false);

  const snowflakes = Array.from({ length: 42 }, (_, index) => ({
    id: index,
    left: `${(index * 37) % 100}%`,
    delay: `${(index % 12) * 0.55}s`,
    duration: `${5 + (index % 7)}s`,
    size: `${12 + (index % 4) * 5}px`,
  }));

  function handleGreeting() {
    if (!name.trim()) {
      alert("Please enter your name!");
      return;
    }
    setShowGreeting(true);
  }

  return (
    <main className="christmas-page">
      <div className="glow glow-one" />
      <div className="glow glow-two" />

      <div className="snow-layer" aria-hidden="true">
        {snowflakes.map((flake) => (
          <span
            className="snowflake"
            key={flake.id}
            style={{
              left: flake.left,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
              fontSize: flake.size,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      <div className="top-lights" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <span key={index} style={{ animationDelay: `${index * 0.12}s` }} />
        ))}
      </div>

      <div className="santa" aria-hidden="true">🎅 🛷</div>

      <section className="content">
        <p className="eyebrow">A little magic for the season</p>
        <h1 className="main-title">
          Merry <span>Christmas</span>
        </h1>
        <p className="subtitle">
          May your days be merry, bright and full of wonder.
        </p>

        <div className="tree-wrap" aria-label="Christmas tree">
          <div className="tree-star">⭐</div>
          <div className="tree">🎄</div>
          <div className="tree-shadow" />
          <div className="tree-gifts">🎁 🎁</div>
        </div>

        <div className="greeting-form">
          <label htmlFor="visitor-name">Who are we sending Christmas wishes to?</label>
          <input
            id="visitor-name"
            type="text"
            placeholder="Enter your name..."
            value={name}
            maxLength={35}
            onChange={(event) => {
              setName(event.target.value);
              setShowGreeting(false);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") handleGreeting();
            }}
          />
          <button type="button" onClick={handleGreeting}>
            <span>🎁</span> Open my Christmas wishes
          </button>
        </div>

        {showGreeting && (
          <section className="greeting-card" aria-live="polite">
            <div className="card-sparkle">✦ ✧ ✦</div>
            <div className="gift-open">🎁</div>
            <h2>Merry Christmas, {name.trim()}!</h2>
            <p>
              May your home be filled with laughter, your heart with love,
              and your year with beautiful moments.
            </p>
            <div className="card-footer">With warm wishes ❤️</div>
            <div className="confetti" aria-hidden="true">
              🎉 ✨ 🎊 ✨ 🎉
            </div>
          </section>
        )}

        <div className="bottom-decor" aria-hidden="true">
          <span>✨</span><span>❄️</span><span>⭐</span><span>❄️</span><span>✨</span>
        </div>
      </section>

      <footer>Made with <span>♥</span> for Christmas 2026</footer>
    </main>
  );
}

export default App;
