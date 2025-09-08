import React, { useState } from 'react';
import { message } from './legacy';
import { createDataItemSigner } from '@permaweb/aoconnect';

interface ChatSendProps {
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}

const ChatSend: React.FC<ChatSendProps> = ({
  disabled = false, 
  placeholder = "Type your message...",
  className = ""
}) => {
  const [messageText, setMessageText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageText.trim() && !disabled) {
      // Send message to out AO Process
      message({
        // Insert your process ID here
        process: "pt-5lOT0f-t6ifUAnRoBahQDEYPVIcOUPrk1RfnSr2Y",
        tags: [{
            name: "Action",
            value: "Chat",
        }],
        data: messageText,
        signer: createDataItemSigner(globalThis.arweaveWallet),
      })
    
      setMessageText('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`chat-send ${className}`}>
      <div className="chat-send-container">
        <input
          type="text"
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled}
          className="chat-send-input"
        />
        <button
          type="submit"
          disabled={disabled || !messageText.trim()}
          className="chat-send-button"
        >
          Send
        </button>
      </div>
    </form>
  );
};

export default ChatSend;
