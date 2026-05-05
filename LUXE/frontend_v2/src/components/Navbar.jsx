import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, User, Heart, Menu, ChevronDown } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  return (
    <header className="navbar-v2">
      <div className="nav-top">
        <div className="container nav-container">
          {/* Logo */}
          <Link to="/" className="logo-v2">
            LUXE<span>.</span>
          </Link>

          {/* Categories - Myntra Style */}
          <nav className="nav-links-v2">
            <Link to="/shop?cat=Men">MEN</Link>
            <Link to="/shop?cat=Women">WOMEN</Link>
            <Link to="/shop?cat=Home">HOME & LIVING</Link>
            <Link to="/shop?cat=Offers" className="offer-link">OFFERS</Link>
          </nav>

          {/* Search Bar - Amazon Style (Prominent) */}
          <div className="nav-search-v2">
            <div className="search-box-v2">
              <Search size={18} className="search-icon" />
              <input 
                type="text" 
                placeholder="Search for products, brands and more"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Action Icons - Myntra Style (Icon + Label) */}
          <div className="nav-actions-v2">
            <div className="nav-action-item profile-trigger" 
                 onMouseEnter={() => setIsProfileOpen(true)}
                 onMouseLeave={() => setIsProfileOpen(false)}>
              <User size={20} />
              <span>Profile</span>
              {isProfileOpen && (
                <div className="profile-dropdown-v2 shadow-md">
                  <div className="dropdown-header">
                    <h4>Welcome</h4>
                    <p>To access account and manage orders</p>
                    <Link to="/login" className="btn-login-v2">LOGIN / SIGNUP</Link>
                  </div>
                  <hr />
                  <div className="dropdown-links">
                    <Link to="/orders">Orders</Link>
                    <Link to="/wishlist">Wishlist</Link>
                    <Link to="/contact">Contact Us</Link>
                    <Link to="/profile">Edit Profile</Link>
                  </div>
                </div>
              )}
            </div>

            <Link to="/wishlist" className="nav-action-item">
              <Heart size={20} />
              <span>Wishlist</span>
            </Link>

            <Link to="/cart" className="nav-action-item">
              <div className="bag-icon-wrapper">
                <ShoppingBag size={20} />
                <span className="bag-count">2</span>
              </div>
              <span>Bag</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
