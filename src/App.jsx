import { useState } from "react";
import "./App.css";

export default function App() {
  const [goal, setGoal] = useState(() => Math.floor(Math.random() * 50) + 1);
  // const [goal, setGoal] = useState(2);
  const [attempts, setAttempts] = useState(0);
  const [score, setScore] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [result, setResult] = useState("");

  const handleGenerate = () => {
    if (gameOver) return;

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    const generatedScore = Math.floor(Math.random() * 5) + 1;  // Generates a score between 1 and 5, no need to calculate the remaining value

    setScore(generatedScore);
    const newTotal = totalScore + generatedScore;
    setTotalScore(newTotal);

    // const winner = "🎉 You Win!"
    // const loser = "❌ You Lost"

    if (newTotal === goal) {
      setGameOver(true);
      setResult("🎉 You Win!");
    } else if (newAttempts >= 15) {
      setGameOver(true);
      setResult("❌ You Lost");
    }
  };

  const handleRestart = () => {
    setGoal(Math.floor(Math.random() * 50) + 1);
    // setGoal(2);
    setAttempts(0);
    setScore(0);
    setTotalScore(0);
    setGameOver(false);
    setResult("");
  };

  return (
    <div className={`game ${
      result.includes("Win") ? "win" :
      result.includes("Lost") ? "lose" : ""
    }`}>
      <div className="stats">
        <div>Your Goal: <strong>{goal}</strong></div>
        <div>Attempts: <strong>{attempts}</strong> / 15</div>
      </div>

      <div className="score-box">{score}</div>

      <button onClick={handleGenerate} disabled={gameOver}>
      {gameOver ? (
        <span className="result-text">{result}</span>
        ) : (
        "🎲 Generate"
    )}
      </button>


      {gameOver && (
        <button onClick={handleRestart} className="restart">
          🔄 Restart Game
        </button>
      )}

      <div className="total">Total Score: {totalScore}</div>

      <div className="balls">
        {Array.from({ length: totalScore }).map((_, i) => (
          <div key={i} className="ball"></div>
        ))}
      </div>
    </div>
  );
}
