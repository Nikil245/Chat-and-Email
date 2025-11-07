import React from 'react';

function Sidebar({ activeSection, setActiveSection, onLogout }) {
  return (
    <div className="sidebar">
      <div className="logo">
        MessengerHub
        <span>COMMUNICATE</span>
      </div>
      <button
        className={`nav-btn ${activeSection === 'chat' ? 'active' : ''}`}
        onClick={() => setActiveSection('chat')}
      >
        <span className="icon"><img src="./chat-dots.svg" height="30px" alt="chat" /></span>
        <span>Chat</span>
      </button>
      <button
        className={`nav-btn ${activeSection === 'email' ? 'active' : ''}`}
        onClick={() => setActiveSection('email')}
      >
        <span className="icon"><img src="./envelope-at.svg" height="30px" alt="email" /></span>
        <span>Email</span>
      </button>
      <button className="nav-btn" id="logoutBtn" onClick={onLogout}>
        <span className="icon"><img src="./box-arrow-left.svg" height="30px" alt="logout" /></span>
        <span>Logout</span>
      </button>
    </div>
  );
}

export default Sidebar;