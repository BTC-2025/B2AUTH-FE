import React from 'react';
import Navbar from './Navbar';
import './ProductDetails.css';

// Dummy data for accounts based on product
const getDummyAccounts = (productId) => {
    return {
        public: [
            { id: `${productId}-pub-1`, name: 'Personal Account', type: 'Public', status: 'Active' },
            { id: `${productId}-pub-2`, name: 'Family Account', type: 'Public', status: 'Active' },
        ],
        business: [
            { id: `${productId}-bus-1`, name: 'Acme Corp', type: 'Business', status: 'Active', role: 'Admin' },
            { id: `${productId}-bus-2`, name: 'Tech Solutions LLC', type: 'Business', status: 'Inactive', role: 'Viewer' },
        ]
    };
};

function ProductDetails({ product, onBack, onSelectAccount }) {
    const accounts = getDummyAccounts(product.id);

    const renderAccountList = (accountList, title) => (
        <div className="account-section">
            <h3 className="section-title">{title}</h3>
            <div className="account-list">
                {accountList.map(acc => (
                    <div key={acc.id} className="glass account-item" onClick={() => onSelectAccount(acc)}>
                        <div className="account-info">
                            <h4>{acc.name}</h4>
                            <span className={`status-badge ${acc.status.toLowerCase()}`}>{acc.status}</span>
                        </div>
                        <div className="account-meta">
                            <span>{acc.type}</span>
                            {acc.role && <span> • Role: {acc.role}</span>}
                        </div>
                        <button className="view-btn">View Sessions →</button>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-content">
                <div className="page-header">
                    <button className="back-btn" onClick={onBack}>← Back to Dashboard</button>
                    <div className="product-info">
                        <span className="product-icon-large">{product.icon}</span>
                        <div>
                            <h2>{product.name}</h2>
                            <p>{product.description}</p>
                        </div>
                    </div>
                </div>

                <div className="accounts-container">
                    {renderAccountList(accounts.public, "Public Accounts")}
                    {renderAccountList(accounts.business, "Business Accounts")}
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;
