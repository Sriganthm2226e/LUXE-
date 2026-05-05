import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="container animate-fade" style={{paddingTop: '120px', paddingBottom: '5rem'}}>
      <h1 className="luxury-text">Contact LUXE</h1>
      <div style={{marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
          <Mail color="#ff3f6c" />
          <span>support@luxe.com</span>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
          <Phone color="#ff3f6c" />
          <span>+1 (800) LUXE-PRO</span>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
          <MapPin color="#ff3f6c" />
          <span>123 Luxury Lane, Beverly Hills, CA 90210</span>
        </div>
      </div>
    </div>
  );
};

export default Contact;
