import React, { useState, useEffect } from 'react';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import Admin from './components/Admin';
import Footer from './components/Footer';
import { productsUrl } from './api';

export default function App() {
  const [products, setProducts] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [view, setView] = useState('shop');
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  async function fetchAll() {
    setLoading(true);
    try {
      const res = await fetch(`${productsUrl()}`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchAll(); }, []);

  const categories = ['all', ...new Set(products.map(p => p.category).filter(Boolean))];
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{display:'flex', flexDirection:'column', minHeight:'100vh'}}>
      <header className="app-header">
        <div className="app-header-content">
          <img src="/logo.svg" alt="Nawrang Logo" className="app-header-logo" />
          <h2>Nawrang Bakery</h2>
        </div>
        <nav className="app-nav">
          <a href="#shop" className="nav-link" onClick={(e) => { e.preventDefault(); setView('shop'); setTimeout(() => document.getElementById('shop').scrollIntoView({behavior:'smooth'}), 100); }}>Shop</a>
          <a href="#about" className="nav-link" onClick={(e) => { e.preventDefault(); setView('shop'); setTimeout(() => document.getElementById('about').scrollIntoView({behavior:'smooth'}), 100); }}>About</a>
          <a href="#testimonials" className="nav-link" onClick={(e) => { e.preventDefault(); setView('shop'); setTimeout(() => document.getElementById('testimonials').scrollIntoView({behavior:'smooth'}), 100); }}>Reviews</a>
          <a href="#contact" className="nav-link" onClick={(e) => { e.preventDefault(); setView('shop'); setTimeout(() => document.getElementById('contact').scrollIntoView({behavior:'smooth'}), 100); }}>Contact</a>
        </nav>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={() => setView('shop')}>🛒 Shop</button>
          <button className="btn btn-primary" onClick={() => setView('admin')}>⚙️ Admin</button>
        </div>
      </header>

      {view === 'shop' && (
        <>
          {/* Hero Banner */}
          <section className="hero-banner">
            <div className="hero-overlay"></div>
            <div className="hero-content">
              <h1 className="hero-title">Freshly Baked Perfection</h1>
              <p className="hero-subtitle">Handcrafted pastries & bread made with love every single day</p>
              <button className="btn btn-hero" onClick={() => document.getElementById('shop').scrollIntoView({behavior:'smooth'})}>Explore Our Menu</button>
            </div>
            <div className="hero-badges">
              <div className="badge">🥖 100% Fresh</div>
              <div className="badge">👨‍🍳 Artisan Made</div>
              <div className="badge">✨ Premium Quality</div>
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="about-section">
            <div className="about-content">
              <div className="about-text">
                <h2>Our Story</h2>
                <p>At Nawrang Bakery, we believe that every bite should be an experience. Our team of master bakers wakes up before dawn to craft the finest pastries, bread, and desserts using only the freshest ingredients sourced from trusted suppliers. With over a decade of excellence, we've become the community's favorite destination for authentic, delicious baked goods.</p>
                <div className="about-features">
                  <div className="feature-item">
                    <span className="feature-icon">🌾</span>
                    <span>Premium Ingredients</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">⏰</span>
                    <span>Fresh Daily</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">👨‍🍳</span>
                    <span>Expert Crafted</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">🎯</span>
                    <span>Customer Loved</span>
                  </div>
                </div>
              </div>
              <div className="about-image">
                <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop" alt="Fresh Cake" className="about-pastry-image" />
              </div>
            </div>
          </section>

          {/* Why Choose Us Section */}
          <section className="why-us-section">
            <h2 className="section-title">Why Choose Nawrang?</h2>
            <div className="why-us-grid">
              <div className="why-card">
                <div className="why-icon">🏆</div>
                <h3>Award Winning</h3>
                <p>Recognized for excellence in taste, quality, and innovation in the baking industry</p>
              </div>
              <div className="why-card">
                <div className="why-icon">🚚</div>
                <h3>Fast Delivery</h3>
                <p>Same-day delivery available for orders placed before 10 AM</p>
              </div>
              <div className="why-card">
                <div className="why-icon">💰</div>
                <h3>Great Value</h3>
                <p>Premium quality at competitive prices with special discounts for bulk orders</p>
              </div>
              <div className="why-card">
                <div className="why-icon">🤝</div>
                <h3>Customer First</h3>
                <p>Dedicated support team available 24/7 to assist with your orders</p>
              </div>
              <div className="why-card">
                <div className="why-icon">🌱</div>
                <h3>Sustainable</h3>
                <p>Eco-friendly packaging and sourcing from local, sustainable suppliers</p>
              </div>
              <div className="why-card">
                <div className="why-icon">✅</div>
                <h3>Quality Assured</h3>
                <p>100% satisfaction guarantee on all products, or your money back</p>
              </div>
            </div>
          </section>

          {/* Main Shop Section with Filters */}
          <div id="shop" className="shop-section">
            <h2 className="section-title">Our Finest Creations</h2>
            
            {/* Search and Filter Bar */}
            <div className="shop-controls">
              <div className="search-box">
                <input 
                  type="text" 
                  placeholder="🔍 Search products..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
              <div className="category-filters">
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat === 'all' ? 'All Products' : cat}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <p style={{textAlign:'center', color:'#9a7a72', fontSize:'16px', padding:'40px'}}>
                <span className="loading-spinner">⏳</span> Preparing our menu...
              </p>
            ) : filteredProducts.length > 0 ? (
              <ProductList products={filteredProducts} onSelect={(id) => setSelectedId(id)} />
            ) : (
              <p style={{textAlign:'center', color:'#9a7a72', fontSize:'16px', padding:'40px'}}>
                No products found matching your search.
              </p>
            )}
            
            {selectedId && (
              <ProductDetail id={selectedId} onClose={() => setSelectedId(null)} />
            )}
          </div>

          {/* Special Offers Section */}
          <section className="special-offers-section">
            <h2 className="section-title">Special Offers This Week</h2>
            <div className="offers-grid">
              <div className="offer-card">
                <div className="offer-badge">20% OFF</div>
                <h3>Sourdough Bread</h3>
                <p>Artisan-crafted with traditional techniques</p>
                <p className="offer-price"><span className="original">$8.99</span> $7.19</p>
              </div>
              <div className="offer-card">
                <div className="offer-badge">Buy 2 Get 1</div>
                <h3>Croissants Pack</h3>
                <p>Buttery, flaky, and absolutely divine</p>
                <p className="offer-price">3 for $12.99</p>
              </div>
              <div className="offer-card">
                <div className="offer-badge">FREE</div>
                <h3>Free Delivery</h3>
                <p>On orders over $30 (use code: FRESH30)</p>
                <p className="offer-price">Limited Time</p>
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section id="testimonials" className="testimonials-section">
            <h2 className="section-title">What Our Customers Love</h2>
            <div className="testimonials-grid">
              <div className="testimonial-card">
                <div className="stars">★★★★★</div>
                <p className="testimonial-text">"The croissants are absolutely divine! Crispy on the outside, buttery inside. Simply perfect."</p>
                <p className="testimonial-author">— Sarah M.</p>
              </div>
              <div className="testimonial-card">
                <div className="stars">★★★★★</div>
                <p className="testimonial-text">"I've been coming here for 5 years. The quality has never wavered. Absolutely recommend!"</p>
                <p className="testimonial-author">— Ahmed K.</p>
              </div>
              <div className="testimonial-card">
                <div className="stars">★★★★★</div>
                <p className="testimonial-text">"Best sourdough in the city. The flavor is incredible. Worth every penny!"</p>
                <p className="testimonial-author">— Emma T.</p>
              </div>
              <div className="testimonial-card">
                <div className="stars">★★★★★</div>
                <p className="testimonial-text">"Their pastry box is perfect for special occasions. Always impressed my guests!"</p>
                <p className="testimonial-author">— James L.</p>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="contact-section">
            <h2 className="section-title">Get In Touch</h2>
            <div className="contact-content">
              <div className="contact-info">
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <div>
                    <h4>Location</h4>
                    <p>123 Baker Street<br/>Artisan District<br/>Sweet City, SC 12345</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <div>
                    <h4>Phone</h4>
                    <p>(555) 123-4567<br/>Mon-Fri: 6AM - 8PM<br/>Sat-Sun: 7AM - 6PM</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">✉️</span>
                  <div>
                    <h4>Email</h4>
                    <p>hello@nawrangbakery.com<br/>orders@nawrangbakery.com<br/>support@nawrangbakery.com</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🕐</span>
                  <div>
                    <h4>Hours</h4>
                    <p>Mon-Fri: 6:00 AM - 8:00 PM<br/>Saturday: 7:00 AM - 9:00 PM<br/>Sunday: 7:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
              <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Thank you! We will get back to you soon.'); }}>
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Your Email" required />
                <textarea placeholder="Your Message" rows="5" required></textarea>
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </div>
          </section>

          {/* Newsletter Section */}
          <section className="newsletter-section">
            <div className="newsletter-content">
              <h2>Get Fresh Offers</h2>
              <p>Subscribe to our newsletter for weekly specials, baking tips, and exclusive discounts</p>
              <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); alert('Thanks for subscribing! 🎉'); }}>
                <input type="email" placeholder="Enter your email" required />
                <button type="submit" className="btn btn-subscribe">Subscribe</button>
              </form>
            </div>
          </section>
        </>
      )}

      {view === 'admin' && (
        <div className="container">
          <Admin onChange={() => fetchAll()} products={products} />
        </div>
      )}

      <Footer />
    </div>
  );
}
