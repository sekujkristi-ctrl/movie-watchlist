import React, { useState } from "react";
import API from "../api/api";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);

      alert("Login u krye me sukses.");

      navigate("/dashboard");
      window.location.reload();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Email ose password i pasakte."
      );
    }
  };

  return (
    <div className="card auth-card">
      <h1>Login</h1>

      <form onSubmit={handleLogin}>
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

        <button type="submit">Login</button>
      </form>

      <p>
        Nuk ke llogari? <Link to="/register">Regjistrohu</Link>
      </p>
    </div>
  );
}

export default Login;