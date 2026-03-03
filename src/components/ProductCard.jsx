import React from 'react';
import './ProductCard.css';

function ProductCard({ product, onClick }) {
    return (
        <div className="glass product-card" onClick={onClick}>
            <div className="product-icon">{product.icon}</div>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
        </div>
    );
}

export default ProductCard;
