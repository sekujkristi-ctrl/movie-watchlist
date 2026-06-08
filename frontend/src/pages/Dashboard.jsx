import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const email = localStorage.getItem("userEmail");

  return (
    <div className="card">
      <h1>Dashboard</h1>
      <p>Mire se erdhe: <strong>{email}</strong></p>
      <p>
        Ky aplikacion perdor React Functional Components, React Hooks,
        React Router dhe komunikim me API per menaxhimin e filmave.
      </p>
      <Link className="main-link" to="/movies">Shko te Movie Watchlist</Link>
    </div>
  );
}

export default Dashboard;
