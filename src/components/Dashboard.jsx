import React from 'react';
import Navbar from './Navbar';
import ProductCard from './ProductCard';
import './Dashboard.css';

const products = [
    { id: 'ecommerce', name: 'E-Commerce', icon: '🛒', description: 'Manage online store sales and inventory' },
    { id: 'chat', name: 'Chat App', icon: '💬', description: 'Internal team communication and channels' },
    { id: 'mail', name: 'Mail', icon: '📧', description: 'Enterprise email management system' },
    { id: 'b2b', name: 'B2B Portal', icon: '🤝', description: 'Business to business client relationships' },
    { id: 'inventory', name: 'Inventory', icon: '📦', description: 'Warehouse and stock tracking' },
    { id: 'fashion', name: 'Fashion Store', icon: '👗', description: 'Apparel retail management' },
    { id: 'organic', name: 'Organic Fresh', icon: '🥬', description: 'Grocery and produce supply chain' },
];

function Dashboard({ onSelectProduct }) {
    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-content">
                <div className="dashboard-header">
                    <h2>Company Products</h2>
                    <p>Select a product to manage associated accounts and sessions.</p>
                </div>
                <div className="product-grid">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onClick={() => onSelectProduct(product)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
