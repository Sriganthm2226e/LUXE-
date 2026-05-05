import React, { useState } from 'react';
import { products } from '../data/products';
import { Star, Heart, ShoppingBag, Filter, ChevronLeft, ChevronRight, Share2 } from 'lucide-react';
import './Home.css';

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(20000);
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000",
      title: "Premium Essentials",
      subtitle: "Up to 40% OFF on Luxury Brands"
    },
    {
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000",
      title: "Elegance Redefined",
      subtitle: "Discover the new Summer Collection"
    }
  ];

  const categories = ["All", "Apparel", "Accessories", "Fragrance", "Home"];

  const filteredProducts = products.filter(p => 
    (activeCategory === 'All' || p.category === activeCategory) && 
    p.price <= priceRange
  );

  return (
    <div className="home-v2">
      {/* Banner - Professional Style */}
      <section className="hero-banner-v2">
        <div className="banner-slide" style={{ backgroundImage: `url(${banners[currentSlide].image})` }}>
          <div className="banner-overlay">
            <div className="container">
              <div className="banner-text animate-fade">
                <h1>{banners[currentSlide].title}</h1>
                <p>{banners[currentSlide].subtitle}</p>
                <button className="btn-banner">EXPLORE NOW</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container main-content-v2">
        {/* Sidebar Filters - Myntra Style */}
        <aside className="filters-v2">
          <div className="filter-header">
            <h3>FILTERS</h3>
            <button className="clear-all">CLEAR ALL</button>
          </div>

          <div className="filter-section">
            <h4>CATEGORIES</h4>
            {categories.map(cat => (
              <label key={cat} className="filter-label">
                <input 
                  type="radio" 
                  name="category" 
                  checked={activeCategory === cat}
                  onChange={() => setActiveCategory(cat)}
                />
                <span className="checkmark"></span>
                {cat}
              </label>
            ))}
          </div>

          <div className="filter-section">
            <h4>PRICE</h4>
            <div className="price-slider">
              <input 
                type="range" 
                min="0" 
                max="20000" 
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
              />
              <p>Under ${priceRange}</p>
            </div>
          </div>

          <div className="filter-section">
            <h4>RATINGS</h4>
            {[4, 3, 2].map(r => (
              <label key={r} className="filter-label">
                <input type="checkbox" />
                <span className="checkmark"></span>
                {r} <Star size={12} fill="#ffb400" color="#ffb400" /> & Above
              </label>
            ))}
          </div>
        </aside>

        {/* Product Grid - Amazon/Myntra Clean Style */}
        <main className="shop-main-v2">
          <div className="shop-header-v2">
            <h2>{activeCategory === 'All' ? 'Everything For You' : activeCategory}</h2>
            <div className="sort-by">
              Sort by: <span>Recommended</span> <ChevronDown size={14} />
            </div>
          </div>

          <div className="product-grid-v2">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card-v2">
                <div className="card-image-v2">
                  <img src={product.image} alt={product.name} />
                  <button className="wishlist-overlay"><Heart size={18} /></button>
                  <div className="rating-badge-v2">
                    {product.rating} <Star size={10} fill="#03a685" color="#03a685" /> | 4.2k
                  </div>
                </div>
                
                <div className="card-info-v2">
                  <h3 className="brand-name">LUXE Brand</h3>
                  <h4 className="product-name-v2">{product.name}</h4>
                  <div className="price-row-v2">
                    <span className="current-price">${product.price}</span>
                    <span className="original-price">${product.price + 100}</span>
                    <span className="discount">(40% OFF)</span>
                  </div>
                  
                  <div className="card-actions-v2">
                    <button className="btn-add-bag">
                      <ShoppingBag size={16} /> ADD TO BAG
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

// Helper for chevron since I didn't import it in this file block
const ChevronDown = ({size}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>;

export default Home;
