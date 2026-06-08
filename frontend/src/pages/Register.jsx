import React from "react";
import API from "../api/api";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", {
        username: fullName,
        email,
        password,
      });

      alert("Regjistrimi u krye me sukses.");

      navigate("/login");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Gabim gjatë regjistrimit"
      );
    }
  };

  return (
    <div className="card auth-card">
      <h1>Register</h1>

      <form onSubmit={handleRegister}>
        <label>Emri i plotë</label>

        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        <label>Email</label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>
      </form>

      <p>
        Ke llogari? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Register;
