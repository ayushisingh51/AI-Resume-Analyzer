import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">

      <div className="navbar">
        <h2>RESUMIND</h2>
        <button onClick={() => navigate("/upload")}>
          Upload Resume
        </button>
      </div>

      <h1>Track Your Applications & Resume Ratings</h1>
      <p>Review your submissions and check AI-powered feedback.</p> 

      <div className="cards">
        <div className="card">Google</div>
        <div className="card">Microsoft</div>
        <div className="card">Apple</div>
      </div>

    </div>
  );
}

export default Dashboard;