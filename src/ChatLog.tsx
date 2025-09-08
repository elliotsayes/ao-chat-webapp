import React, { useState, useEffect, useRef } from 'react';
import { message, result } from './legacy';
import { createDataItemSigner } from '@permaweb/aoconnect';

interface ChatMessage {
  sender: string;
  message: string;
}

interface ChatLogProps {
  updateInterval?: number; // in milliseconds
  className?: string;
}

const ChatLog: React.FC<ChatLogProps> = ({
  updateInterval = 2000, // Default 2 seconds
  className = ""
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const fetchMessages = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Query the AO process for chat messages
      const message_id = await message({
        // Insert your process ID here
        process: "pt-5lOT0f-t6ifUAnRoBahQDEYPVIcOUPrk1RfnSr2Y",
        tags: [{
          name: "Action",
          value: "Log"
        }],
        signer: createDataItemSigner(globalThis.arweaveWallet),
      });

      const response = await result({
        message: message_id,
        process: "pt-5lOT0f-t6ifUAnRoBahQDEYPVIcOUPrk1RfnSr2Y"
      });

      console.log({response});

      if (response && response.Messages && response.Messages[0]) {
        // Parse the messages from the response
        const chatMessages: ChatMessage[] = JSON.parse(response.Messages[0].Data)
        
        setMessages(chatMessages);
      }
    } catch (err) {
      console.error('Error fetching messages:', err);
      setError('Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchMessages();

    // Set up periodic updates
    intervalRef.current = setInterval(fetchMessages, updateInterval);

    // Cleanup interval on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [updateInterval]);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    scrollToBottom();
  }, [messages]);

  const formatSender = (sender: string) => {
    // Truncate long sender names and add ellipsis
    return sender.length > 20 ? `${sender.substring(0, 20)}...` : sender;
  };

  return (
    <div className={`chat-log ${className}`}>
      <div className="chat-log-header">
        <h3>Chat Messages</h3>
        {loading && <span className="loading-indicator">Loading...</span>}
        {error && <span className="error-indicator">{error}</span>}
      </div>
      
      <div className="chat-log-messages">
        {messages.length === 0 && !loading ? (
          <div className="no-messages">No messages yet. Start the conversation!</div>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className="chat-message">
              <div className="message-sender">
                {formatSender(msg.sender)}
              </div>
              <div className="message-content">
                {msg.message}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default ChatLog;
