import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { text: "Welcome to LUXE. How may I assist you with our premium collection today?", isBot: true }
  ]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { text: input, isBot: false };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        text: "I'm your LUXE assistant. I'm currently being upgraded with Gemini AI to serve you better. How can I help with your order?", 
        isBot: true 
      }]);
    }, 1000);
  };

  return (
    <div className="chatbot-wrapper">
      {!isOpen && (
        <button className="chatbot-trigger animate-fade" onClick={() => setIsOpen(true)}>
          <Bot size={28} />
        </button>
      )}

      {isOpen && (
        <div className="chatbot-window glass-morphism animate-fade">
          <div className="chatbot-header">
            <div className="bot-info">
              <Bot size={20} color="var(--primary)" />
              <span>LUXE Concierge</span>
            </div>
            <button onClick={() => setIsOpen(false)}><X size={20} /></button>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.isBot ? 'bot' : 'user'}`}>
                <div className="message-bubble">{msg.text}</div>
              </div>
            ))}
          </div>

          <form className="chatbot-input" onSubmit={handleSend}>
            <input 
              type="text" 
              placeholder="Ask about products..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit"><Send size={18} /></button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
