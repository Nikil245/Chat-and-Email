import React, { useState, useRef, useEffect } from 'react';
import NewChatModal from './NewChatModal';

function ChatSection({ currentUser }) {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [chatTitle, setChatTitle] = useState('Chat Room');
  const [chatSubtitle, setChatSubtitle] = useState(
    currentUser
      ? `You are signed in as ${currentUser.email}`
      : 'Start a conversation with our intelligent assistant'
  );
  const chatBoxRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  };

  const appendMessage = (sender, text) => {
    setMessages(prev => [...prev, { sender, text }]);
  };

  const getRandomResponse = () => {
    const responses = [
      "That's interesting! Tell me more 😊",
      "I understand! How can I assist you further?",
      "Great question! Let me help you with that.",
      "Got it! What else would you like to know?",
      "Perfect! I'm here to help.",
      "Thanks for sharing! Anything else on your mind?"
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    appendMessage('user', input);
    setInput('');
    setTimeout(() => appendMessage('bot', getRandomResponse()), 800);
  };

  const startNewChat = (email) => {
    const name = email.split('@')[0];
    setChatTitle(`Chat with ${name}`);
    setChatSubtitle(`Chatting with ${email}`);
    setMessages([]);
    appendMessage('bot', `Starting new chat with ${email}...`);
    setModalOpen(false);
  };

return (
  <>
    <div className="header">
      <div>
        <h2 id="chatHeaderTitle">{chatTitle}</h2>
        <p id="chatHeaderSubtitle">{chatSubtitle}</p>
      </div>
      <button className="new-chat-btn" onClick={() => setModalOpen(true)}>
        New Chat
      </button>
    </div>

    <div className="content">
      {modalOpen && (
        <NewChatModal
          onClose={() => setModalOpen(false)}
          onStartChat={startNewChat}
        />
      )}

      <div className="chat-box" ref={chatBoxRef}>
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.sender}`}>
            <div className="message-bubble">{msg.text}</div>
          </div>
        ))}
      </div>

      <div className="chat-input-wrapper">
        <input
          type="text"
          id="chatInput"
          placeholder="Type your message here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
        />
        <button className="send-btn" onClick={sendMessage}>Send</button>
      </div>
    </div>
  </>
);
}

export default ChatSection;