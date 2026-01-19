import React from "react";
import { useNavigate } from "react-router-dom";
import './Home.css'

const Home = () => {
  const navigate = useNavigate();

  const handleRegister = () => {
    navigate("/register");
  };
  const handleLogin = () => {
    navigate("/login");
  };
  return (
    <div className="homepage-container">
      <h1>Welcome to Jokebox</h1>
      <p>
        Jokebox is your go-to app for a quick laugh. Discover a world of jokes
        and laughter! Register to get started, and if you're already a user,
        simply log in to access your personalized jokes.
      </p>
      <div className="button-container">
        <button onClick={handleRegister} className="btn">
          Register
        </button>
        <button onClick={handleLogin} className="btn">
          Login
        </button>
      </div>
    </div>
  );
};

export default Home;
