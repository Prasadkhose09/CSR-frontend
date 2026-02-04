import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { saveTokens } from "../auth/authService";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await api.post("/auth/login", {
        username,
        password,
      });

      const { accessToken, refreshToken } = response.data;

      saveTokens(accessToken, refreshToken);

      navigate("/dashboard");
    } catch (err) {
  console.log("Login error:", err.response);
  setError("Login failed. Check console.");
}
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="app-title">
          CivicScore <span>🇮🇳</span>
        </h1>

        <p className="tagline">
          Responsible citizens. Stronger India.
        </p>

        <form className="login-form" onSubmit={handleLogin}>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button type="submit">Login Securely</button>
        </form>

        <p className="footer-text">
          A Better India Initiative
        </p>
      </div>
    </div>
  );
}

export default Login;
