import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import './SupportWidgets.css';

const SupportWidgets = () => {
  return (
    <div className="support-widgets">
      <a 
        href="https://wa.me/yournumber" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="support-btn whatsapp"
        title="WhatsApp Support"
      >
        <MessageCircle size={24} />
      </a>
      <a 
        href="mailto:support@luxe.com" 
        className="support-btn email"
        title="Email Support"
      >
        <Mail size={24} />
      </a>
    </div>
  );
};

export default SupportWidgets;
