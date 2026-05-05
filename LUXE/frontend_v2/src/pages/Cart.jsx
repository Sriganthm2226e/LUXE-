import React, { useState } from 'react';
import { Trash2, ShoppingBag, Heart, ChevronRight, ShieldCheck, RefreshCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Golden Silk Robe",
      brand: "LUXE Brand",
      price: 299,
      originalPrice: 499,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&q=80&w=800",
      returnDays: 14
    },
    {
      id: 5,
      name: "Onyx Fragrance",
      brand: "LUXE Brand",
      price: 180,
      originalPrice: 300,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800",
      returnDays: 10
    }
  ]);

  const removeItem = (id) => setCartItems(prev => prev.filter(item => item.id !== id));

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalMRP = cartItems.reduce((acc, item) => acc + (item.originalPrice * item.quantity), 0);
  const discount = totalMRP - subtotal;
  const platformFee = 20;
  const total = subtotal + platformFee;

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty-v2 container animate-fade">
        <img src="https://constant.myntassets.com/checkout/assets/img/empty-bag.webp" alt="empty bag" />
        <h2>Hey, it feels so light!</h2>
        <p>There is nothing in your bag. Let's add some items.</p>
        <Link to="/" className="btn-empty-shop">ADD ITEMS FROM WISHLIST</Link>
      </div>
    );
  }

  return (
    <div className="cart-page-v2 container animate-fade">
      <div className="cart-layout-v2">
        {/* Left Side: Items */}
        <div className="cart-items-v2">
          <div className="offers-banner-v2">
            <p>Check for coupons and get extra discounts!</p>
            <button>APPLY</button>
          </div>

          <div className="cart-count-v2">
            <h3>{cartItems.length} ITEMS SELECTED</h3>
            <div className="cart-actions-top">
              <button>REMOVE</button>
              <span>|</span>
              <button>MOVE TO WISHLIST</button>
            </div>
          </div>

          {cartItems.map(item => (
            <div key={item.id} className="cart-item-v2">
              <div className="item-img-v2">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="item-info-v2">
                <div className="item-header-v2">
                  <h4 className="item-brand-v2">{item.brand}</h4>
                  <h3 className="item-name-v2">{item.name}</h3>
                </div>
                
                <div className="item-price-v2">
                  <span className="curr-price">${item.price}</span>
                  <span className="orig-price">${item.originalPrice}</span>
                  <span className="discount-tag">40% OFF</span>
                </div>

                <div className="item-return-v2">
                  <RefreshCcw size={14} /> <strong>{item.returnDays} days</strong> return available
                </div>

                <div className="item-qty-v2">
                  <span>Qty: 1</span> <ChevronRight size={14} />
                </div>
              </div>
              <button className="item-remove-v2" onClick={() => removeItem(item.id)}>
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Right Side: Price Details */}
        <div className="cart-summary-v2">
          <div className="coupons-section-v2">
            <h4>COUPONS</h4>
            <div className="apply-coupon">
              <p>Apply Coupons</p>
              <button>APPLY</button>
            </div>
          </div>

          <div className="price-details-v2">
            <h4>PRICE DETAILS ({cartItems.length} Items)</h4>
            <div className="price-row-v2">
              <span>Total MRP</span>
              <span>${totalMRP}</span>
            </div>
            <div className="price-row-v2">
              <span>Discount on MRP</span>
              <span className="discount-val">-${discount}</span>
            </div>
            <div className="price-row-v2">
              <span>Platform Fee</span>
              <span>${platformFee}</span>
            </div>
            <div className="price-row-v2">
              <span>Shipping Fee</span>
              <span className="discount-val">FREE</span>
            </div>
            <hr />
            <div className="price-row-v2 total-row-v2">
              <span>Total Amount</span>
              <span>${total}</span>
            </div>
            <button className="btn-place-order">PLACE ORDER</button>
          </div>

          <div className="cart-trust-v2">
            <div className="trust-item">
              <ShieldCheck size={24} />
              <span>100% Genuine Products</span>
            </div>
            <div className="trust-item">
              <RefreshCcw size={24} />
              <span>Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
