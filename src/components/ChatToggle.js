import React from 'react';
import './ChatToggle.css';

const ChatToggle = ({ showChat, onToggle }) => {
  return (
    <button 
      className="chat-toggle" 
      onClick={onToggle}
      title="AI Assistant"
    >
      🤖
    </button>
  );
};

export default ChatToggle;