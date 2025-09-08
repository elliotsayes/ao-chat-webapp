import React from 'react';
import ChatLog from './ChatLog';
import ChatSend from './ChatSend';

interface ChatProps {
  className?: string;
  updateInterval?: number;
  placeholder?: string;
}

const Chat: React.FC<ChatProps> = ({
  className = "",
  updateInterval = 2000,
  placeholder = "Type your message..."
}) => {
  return (
    <div className={`chat-container ${className}`}>
      <div className="chat-header">
        <h2>AO Chat</h2>
      </div>
      
      <div className="chat-content">
        <ChatLog 
          updateInterval={updateInterval}
          className="chat-log-section"
        />
        
        <div className="chat-input-section">
          <ChatSend 
            placeholder={placeholder}
            className="chat-send-section"
          />
        </div>
      </div>
    </div>
  );
};

export default Chat;
