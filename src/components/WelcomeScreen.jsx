import React from 'react';

function WelcomeScreen({ onLoginClick, onSignupClick }) {
  return (
    <div className="login-card" style={{ display: 'block' }}>
      <div className="login-logo">
        <img src="./chat-dots.svg" height="50px" alt="logo" />
      </div>
      <h1 className="login-title">Welcome to Chat & Email</h1>
      <p className="login-subtitle">Your all-in-one chat and mail app.</p>
      <div className="welcome-actions">
        <button className="welcome-btn" onClick={onLoginClick}>
          Login
        </button>
        <button className="welcome-btn secondary" onClick={onSignupClick}>
          Sign Up
        </button>
      </div>
    </div>
  );
}

export default WelcomeScreen;