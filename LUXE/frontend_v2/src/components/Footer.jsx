import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, ShieldCheck, RefreshCcw, Truck } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-v2">
      <div className="footer-trust-banner">
        <div className="container trust-container">
          <div className="trust-item">
            <ShieldCheck size={32} />
            <div>
              <h4>100% ORIGINAL</h4>
              <p>guarantee for all products at luxe.com</p>
            </div>
          </div>
          <div className="trust-item">
            <RefreshCcw size={32} />
            <div>
              <h4>Return within 14days</h4>
              <p>of receiving your order</p>
            </div>
          </div>
          <div className="trust-item">
            <Truck size={32} />
            <div>
              <h4>FREE SHIPPING</h4>
              <p>on all premium acquisitions</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container footer-main-v2">
        <div className="footer-links-v2">
          <div className="link-col-v2">
            <h4>ONLINE SHOPPING</h4>
            <Link to="/shop?cat=Men">Men</Link>
            <Link to="/shop?cat=Women">Women</Link>
            <Link to="/shop?cat=Kids">Kids</Link>
            <Link to="/shop?cat=Home">Home & Living</Link>
            <Link to="/shop?cat=Offers">Offers</Link>
          </div>
          <div className="link-col-v2">
            <h4>CUSTOMER POLICIES</h4>
            <Link to="/contact">Contact Us</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/terms">T&C</Link>
            <Link to="/terms">Terms Of Use</Link>
            <Link to="/orders">Track Orders</Link>
            <Link to="/shipping">Shipping</Link>
            <Link to="/cancellation">Cancellation</Link>
            <Link to="/returns">Returns</Link>
          </div>
          <div className="link-col-v2">
            <h4>EXPERIENCE LUXE APP</h4>
            <div className="app-badges">
              <img src="https://constant.myntassets.com/web/assets/img/80cc04e3-5e8f-4aa3-b058-04fcdec4a2cc1528732524191-apple_store.png" alt="app store" />
              <img src="https://constant.myntassets.com/web/assets/img/bc5e1ad5-3b50-4ee0-a907-07fd1c2900951528732524173-google_play.png" alt="play store" />
            </div>
            <h4>KEEP IN TOUCH</h4>
            <div className="social-row-v2">
              <Facebook size={20} />
              <Twitter size={20} />
              <Youtube size={20} />
              <Instagram size={20} />
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom-v2">
        <div className="container">
          <p>© 2024 www.luxe.com. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
