import React, { useState } from 'react';

function SignupForm({ onSignup, onShowLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || password.length < 6) {
      setError('Password must be at least 6 characters');
      setTimeout(() => setError(''), 3000);
      return;
    }
    const user = {
      email,
      name: email.split('@')[0],
      initial: email.charAt(0).toUpperCase(),
    };
    onSignup(user, true);
  };

  return (
    <div className="login-card" style={{ display: 'block' }}>
      <div className="login-logo">
        <img src="./chat-dots.svg" height="50px" alt="logo" />
      </div>
      <h1 className="login-title">Create your account</h1>
      <p className="login-subtitle">to get started with ConnectHub</p>

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="signup-email">Email</label>
          <input
            type="email"
            id="signup-email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="signup-password">Password</label>
          <input
            type="password"
            id="signup-password"
            placeholder="Create a password (min. 6 chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className={`error-message ${error ? 'show' : ''}`} id="signupErrorMessage">
            {error || 'Password must be at least 6 characters'}
          </div>
        </div>
        <div className="login-actions">
          <a href="#" className="form-link" onClick={(e) => { e.preventDefault(); onShowLogin(); }}>
            Already have an account? Sign in
          </a>
          <button type="submit" className="login-btn">Sign Up</button>
        </div>
      </form>
    </div>
  );
}

export default SignupForm;