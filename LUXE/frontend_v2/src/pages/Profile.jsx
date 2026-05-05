import React, { useState } from 'react';
import { User, Package, LogOut, Settings, Camera, Shield, Mail, Phone, MapPin } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const [user, setUser] = useState({
    name: 'Julian Sterling',
    username: 'julian_luxe',
    email: 'julian@luxe.com',
    phone: '+1 234 567 890',
    address: '123 Luxury Lane, Beverly Hills, CA'
  });

  return (
    <div className="profile-page container animate-fade">
      <div className="profile-layout">
        <aside className="profile-sidebar glass-morphism">
          <div className="user-avatar">
            <div className="avatar-circle">
              <User size={60} />
            </div>
            <button className="edit-avatar"><Camera size={16} /></button>
          </div>
          <div className="user-brief">
            <h3>{user.name}</h3>
            <p>@{user.username}</p>
          </div>
          
          <nav className="profile-nav">
            <button className="active"><User size={18} /> Account Info</button>
            <button><Package size={18} /> My Orders</button>
            <button><Settings size={18} /> Settings</button>
            <button><Shield size={18} /> Security</button>
            <hr />
            <button className="logout-link"><LogOut size={18} /> Logout</button>
          </nav>
        </aside>

        <main className="profile-content glass-morphism">
          <div className="content-header">
            <h2>Account Information</h2>
            <button className="btn-luxury small">Save Changes</button>
          </div>

          <form className="profile-form">
            <div className="form-grid">
              <div className="form-group">
                <label><User size={14} /> Full Name</label>
                <input type="text" value={user.name} onChange={(e) => setUser({...user, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label><Mail size={14} /> Email Address</label>
                <input type="email" value={user.email} onChange={(e) => setUser({...user, email: e.target.value})} />
              </div>
              <div className="form-group">
                <label><Phone size={14} /> Phone Number</label>
                <input type="text" value={user.phone} onChange={(e) => setUser({...user, phone: e.target.value})} />
              </div>
              <div className="form-group">
                <label><MapPin size={14} /> Shipping Address</label>
                <input type="text" value={user.address} onChange={(e) => setUser({...user, address: e.target.value})} />
              </div>
            </div>
          </form>

          <div className="recent-orders">
            <h3>Recent Orders</h3>
            <div className="order-mini-card">
              <div className="order-info">
                <p className="order-id">#ORD-8829</p>
                <p className="order-date">Placed on May 1, 2024</p>
              </div>
              <div className="order-status processing">Processing</div>
              <div className="order-total">$479.00</div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profile;
