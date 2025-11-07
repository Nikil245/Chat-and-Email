import React, { useState } from 'react';

function NewChatModal({ onClose, onStartChat }) {
  const [email, setEmail] = useState('');

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleStart = () => {
    if (isValidEmail(email)) {
      onStartChat(email);
      setEmail('');
    } else {
      alert('Please enter a valid email address.');
    }
  };

  return (
    <div className="modal-overlay" style={{ display: 'block' }} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">Start a new chat</div>
        <div className="modal-body">
          <input
            type="email"
            id="modalSearchInput"
            placeholder="Enter email address..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button id="modalStartChatBtn" onClick={handleStart}>
            Start chat
          </button>
        </div>
      </div>
    </div>
  );
}

export default NewChatModal;