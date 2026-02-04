import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Dashboard.css";

function Dashboard() {
  const [score, setScore] = useState(null);

  useEffect(() => {
    api.get("/citizens/me")
      .then((res) => {
        setScore(res.data.currentScore);
      })
      .catch(() => {
        setScore("N/A");
      });
  }, []);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">
        Welcome to CivicScore 🇮🇳
      </h1>

      <p className="dashboard-subtitle">
        Your civic actions shape a better India
      </p>

      <div className="score-card">
        <p className="score-label">Your Civic Score</p>
        <h2 className="score-value">
          {score !== null ? score : "..."}
        </h2>
        <p className="score-hint">
          Maintain a high score to unlock public benefits
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
