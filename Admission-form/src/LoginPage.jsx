import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Simulate login and pass user name
    const userName = email.split("@")[0]; // Just for example
    navigate("/dashboard", { state: { name: userName } });
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form className="form" onSubmit={handleLogin}>
        <label>Email*</label>
        <input
          type="email"
          placeholder="Enter Email"
          required
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password*</label>
        <input
          type="password"
          placeholder="Enter Password"
          required
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="form-button">
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
