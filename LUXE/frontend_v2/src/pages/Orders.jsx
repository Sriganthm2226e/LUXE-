import React from 'react';
import { Package, Truck, CheckCircle, Clock, ChevronRight } from 'lucide-react';
import './Orders.css';

const Orders = () => {
  const orders = [
    {
      id: 'ORD-8829',
      date: 'May 1, 2024',
      total: 479.00,
      status: 'Processing',
      items: 2,
      icon: <Clock size={20} />
    },
    {
      id: 'ORD-7741',
      date: 'April 15, 2024',
      total: 12500.00,
      status: 'Delivered',
      items: 1,
      icon: <CheckCircle size={20} />
    },
    {
      id: 'ORD-6612',
      date: 'March 22, 2024',
      total: 850.00,
      status: 'Shipped',
      items: 1,
      icon: <Truck size={20} />
    }
  ];

  return (
    <div className="orders-page container animate-fade">
      <div className="section-header">
        <h1 className="luxury-text">Order History</h1>
        <p>Track and manage your luxury acquisitions.</p>
      </div>

      <div className="orders-list">
        {orders.map(order => (
          <div key={order.id} className="order-card glass-morphism">
            <div className="order-main">
              <div className={`status-icon ${order.status.toLowerCase()}`}>
                {order.icon}
              </div>
              <div className="order-details">
                <h3>Order {order.id}</h3>
                <p>Placed on {order.date} • {order.items} items</p>
              </div>
            </div>
            
            <div className="order-meta">
              <div className="meta-item">
                <span>Total Amount</span>
                <p>${order.total.toLocaleString()}</p>
              </div>
              <div className="meta-item">
                <span>Status</span>
                <p className={`status-text ${order.status.toLowerCase()}`}>{order.status}</p>
              </div>
            </div>

            <button className="view-details-btn">
              View Details <ChevronRight size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
