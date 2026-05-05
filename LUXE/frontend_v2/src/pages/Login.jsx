import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', email);
  };

  return (
    <div className="auth-page">
      <div className="auth-container glass-morphism animate-fade">
        <div className="auth-header">
          <h1 className="luxury-text">Welcome Back</h1>
          <p>Login to your LUXE account.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <Mail size={18} />
            <input 
              type="email" 
              placeholder="Email Address" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <Lock size={18} />
            <input 
              type="password" 
              placeholder="Password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="auth-actions">
            <Link to="/forgot-password" title="Mock functionality">Forgot Password?</Link>
          </div>

          <button type="submit" className="btn-luxury full-width">
            Login <ArrowRight size={18} />
          </button>
        </form>

        <p className="auth-footer">
          New to LUXE? <Link to="/signup">Create account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
