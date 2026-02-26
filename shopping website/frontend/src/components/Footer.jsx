import React from 'react';

export default function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <img src="/logo.svg" alt="Nawrang Logo" className="footer-logo" />
          <h3>Nawrang Bakery</h3>
          <p>Freshly baked goodness, crafted with love every single day.</p>
          <div className="social-links">
            <a href="#" title="Instagram">📸</a>
            <a href="#" title="Facebook">👍</a>
            <a href="#" title="Twitter">🐦</a>
            <a href="#" title="TikTok">🎵</a>
          </div>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <a href="#shop">Shop</a>
          <a href="#about">About Us</a>
          <a href="#testimonials">Reviews</a>
          <a href="#contact">Contact</a>
        </div>
        
        <div className="footer-section">
          <h4>Information</h4>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Shipping Info</a>
          <a href="#">Returns</a>
        </div>
        
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>📍 123 Baker Street, Artisan District</p>
          <p>📞 (555) 123-4567</p>
          <p>✉️ hello@nawrangbakery.com</p>
          <p>🕐 Mon-Fri: 6AM - 8PM</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 Nawrang Bakery. All Rights Reserved.</p>
        <p>Crafted with ❤️ by our passionate baking team</p>
      </div>
    </footer>
  );
}
