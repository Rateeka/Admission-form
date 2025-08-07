// HomePage.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";
import Header from "./header";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <>
    <Header /> 
    <div className="hero">
      <div className="hero-content">
        <h1>Admission Portal</h1>
        <p>Register or Login to begin your application</p>
        <div className="buttons">
          <button className="btn" onClick={() => navigate("/register")}>
            Register
          </button>
          <button
            className="btn btn-outline"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default HomePage;
