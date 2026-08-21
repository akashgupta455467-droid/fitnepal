import React, { useState } from "react";
import "./login.css";

function Login({ onLogin }) { // receive the onLogin function
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Here you can add real authentication logic later
    alert(`Welcome back, ${email}!`);
    onLogin(email); // notify App that login is successful
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2 className="title">FitNepal Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Log In
          </button>
        </form>

        <p className="signup-text">
          Don’t have an account? <a href="#">Sign Up</a>
        </p>

        <p className="forgot-text">
        I forgot my password? <a href="#">forgot</a>
        </p>

      </div>
    </div>
  );
}

export default Login;
