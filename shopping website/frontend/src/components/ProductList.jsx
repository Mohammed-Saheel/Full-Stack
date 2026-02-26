import React, { Component } from 'react';

export default class ProductList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      failedImages: new Set()
    };
  }

  handleImageError = (productId) => {
    this.setState(prev => {
      const updated = new Set(prev.failedImages);
      updated.add(productId);
      return { failedImages: updated };
    });
  }

  render() {
    const { products = [], onSelect } = this.props;
    const { failedImages } = this.state;
    
    if (products.length === 0) {
      return (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#9a7a72' }}>
          <p style={{fontSize:'18px', fontWeight:300}}>📭 No products available yet.</p>
        </div>
      );
    }
    
    return (
      <div className="product-grid">
        {products.map(p => (
          <div className="card" key={p._id}>
            {!failedImages.has(p._id) && p.imageUrl ? (
              <img 
                src={p.imageUrl} 
                alt={p.name}
                onError={() => this.handleImageError(p._id)}
              />
            ) : (
              <div style={{
                width:'100%',
                height:'200px',
                background:'linear-gradient(135deg, #e8c4a0 0%, #d2b48c 100%)',
                display:'flex',
                alignItems:'center',
                justifyContent:'center',
                fontSize:'48px',
                color:'#7a5a52',
                fontWeight:'500'
              }}>
                🍰
              </div>
            )}
            <div className="card-body">
              <h4>{p.name}</h4>
              {p.category && <p style={{fontSize:'13px', color:'#cd853f', fontWeight:500, marginTop:'4px'}}>{p.category}</p>}
              {p.description && <p style={{fontSize:'13px', marginTop:'6px'}}>{p.description.substring(0, 70)}...</p>}
              <p className="card-price">${p.price?.toFixed(2)}</p>
              <button className="btn btn-primary" style={{marginTop:'auto'}} onClick={() => onSelect(p._id)}>View Details</button>
            </div>
          </div>
        ))}
      </div>
    );
  }
}
