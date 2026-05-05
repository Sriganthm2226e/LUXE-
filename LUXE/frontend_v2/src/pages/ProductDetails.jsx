import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { ShoppingBag, Star, Heart, Share2, ShieldCheck, Truck, RefreshCcw, MapPin, Tag, ChevronRight } from 'lucide-react';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const found = products.find(p => p.id === parseInt(id));
    setProduct(found || products[0]);
  }, [id]);

  if (!product) return <div className="loading">Loading...</div>;

  return (
    <div className="product-page-v2 container animate-fade">
      <div className="breadcrumb-v2">
        <Link to="/">Home</Link> <ChevronRight size={12} /> <Link to="/shop">{product.category}</Link> <ChevronRight size={12} /> {product.name}
      </div>

      <div className="details-container-v2">
        {/* Left Side: Images */}
        <div className="media-section-v2">
          <div className="thumbnails-v2">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className={`thumb-v2 ${i === 1 ? 'active' : ''}`}>
                <img src={product.image} alt="product" />
              </div>
            ))}
          </div>
          <div className="main-media-v2">
            <img src={product.image} alt={product.name} />
          </div>
        </div>

        {/* Right Side: Info */}
        <div className="info-section-v2">
          <div className="brand-header-v2">
            <h2 className="brand-name-v2">LUXE BRAND</h2>
            <h1 className="product-title-v2">{product.name}</h1>
          </div>

          <div className="rating-row-v2">
            <div className="rating-box-v2">
              {product.rating} <Star size={14} fill="#03a685" color="#03a685" />
            </div>
            <span className="rating-count-v2">| 4.2k Ratings</span>
          </div>

          <hr className="divider-v2" />

          <div className="price-section-v2">
            <div className="price-main-v2">
              <span className="curr-price-v2">${product.price}</span>
              <span className="orig-price-v2">MRP <del>${product.price + 100}</del></span>
              <span className="off-v2">(40% OFF)</span>
            </div>
            <p className="tax-info-v2">Inclusive of all taxes</p>
          </div>

          {/* Offers Section - Myntra Style */}
          <div className="offers-section-v2">
            <h4><Tag size={16} /> BEST OFFERS</h4>
            <ul>
              <li>Get flat 10% off on first luxury acquisition. <strong>LUXE10</strong></li>
              <li>15% Instant Discount on Premium Bank Cards.</li>
            </ul>
          </div>

          <div className="action-btns-v2">
            <button className="btn-add-bag-v2">
              <ShoppingBag size={20} /> ADD TO BAG
            </button>
            <button className="btn-wishlist-v2">
              <Heart size={20} /> WISHLIST
            </button>
          </div>

          {/* Delivery Options - Myntra Style */}
          <div className="delivery-section-v2">
            <h4>DELIVERY OPTIONS <Truck size={18} /></h4>
            <div className="pincode-check">
              <input type="text" placeholder="Enter Pincode" />
              <button>CHECK</button>
            </div>
            <p>Please enter PIN code to check delivery time & Pay on Delivery Availability</p>
          </div>

          <div className="product-specs-v2">
            <h4>PRODUCT DETAILS</h4>
            <p>{product.description}</p>
            <ul className="spec-list">
              <li>100% Genuine Product</li>
              <li>Premium Packaging</li>
              <li>Free Customization Available</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
