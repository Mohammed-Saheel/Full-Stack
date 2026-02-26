import React, { useEffect, useState } from 'react';
import { productsUrl } from '../api';

export default function ProductDetail({ id, onClose }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setImageError(false);
      try {
        const res = await fetch(`${productsUrl()}/${id}`);
        const data = await res.json();
        if (mounted) setProduct(data);
      } catch (err) {
        console.error('Error loading product:', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    if (id) load();
    return () => (mounted = false);
  }, [id]);

  if (loading) return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <p style={{textAlign:'center', color:'#9a7a72', fontSize:'16px', padding:'40px'}}>
          <span className="loading-spinner">⏳</span> Loading product details...
        </p>
      </div>
    </div>
  );
  
  if (!product) return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <p style={{textAlign:'center', color:'#c0392b', fontSize:'16px', padding:'40px'}}>
          ❌ Product not found
        </p>
      </div>
    </div>
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <div className="modal-body">
          <div className="modal-image-section">
            {!imageError && product.imageUrl ? (
              <img 
                src={product.imageUrl} 
                alt={product.name}
                onError={() => setImageError(true)}
                className="modal-image"
              />
            ) : (
              <div className="modal-image-placeholder">
                📷 Image not available
              </div>
            )}
          </div>

          <div className="modal-info-section">
            <h2 className="modal-title">{product.name}</h2>
            
            {product.category && (
              <p className="modal-category">
                <strong>Category:</strong> <span>{product.category}</span>
              </p>
            )}
            
            <p className="modal-price">${product.price?.toFixed(2)}</p>
            
            {product.description && (
              <div className="modal-description">
                <strong>Description:</strong>
                <p>{product.description}</p>
              </div>
            )}

            <div className="modal-actions">
              <button className="btn btn-primary" onClick={() => alert('Added to cart! 🛒')}>
                Add to Cart
              </button>
              <button className="btn btn-secondary" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
