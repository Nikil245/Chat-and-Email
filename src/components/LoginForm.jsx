import React, { useState } from 'react';

function LoginForm({ onLogin, onShowSignup, onBackToWelcome }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password');
      setTimeout(() => setError(''), 3000);
      return;
    }
    const user = {
      email,
      name: email.split('@')[0],
      initial: email.charAt(0).toUpperCase(),
    };
    onLogin(user, false);
  };

  return (
    <div className="login-card" style={{ display: 'block' }}>
      <div className="login-logo">
        <img src="./chat-dots.svg" height="50px" alt="logo" />
      </div>
      <h1 className="login-title">Sign in</h1>
      <p className="login-subtitle">to continue to Communication</p>

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="login-email">Email</label>
          <input
            type="email"
            id="login-email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="login-password">Password</label>
          <input
            type="password"
            id="login-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className={`error-message ${error ? 'show' : ''}`} id="loginErrorMessage">
            {error || 'Invalid email or password'}
          </div>
        </div>
        <div className="login-actions">
          <a href="#" className="form-link" onClick={(e) => { e.preventDefault(); onShowSignup(); }}>
            Create account
          </a>
          <button type="submit" className="login-btn">Sign in</button>
        </div>
      </form>
    </div>
  );
}

export default LoginForm;