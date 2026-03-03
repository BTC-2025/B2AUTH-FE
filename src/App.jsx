import { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ProductDetails from './components/ProductDetails';
import SessionDetails from './components/SessionDetails';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedAccount, setSelectedAccount] = useState(null);

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  const navigateToDashboard = () => {
    setActivePage('dashboard');
    setSelectedProduct(null);
    setSelectedAccount(null);
  };

  const navigateToProductDetails = (product) => {
    setSelectedProduct(product);
    setActivePage('productDetails');
  };

  const navigateToSessionDetails = (account) => {
    setSelectedAccount(account);
    setActivePage('sessionDetails');
  };

  return (
    <div className="app-container">
      {activePage === 'dashboard' && (
        <Dashboard onSelectProduct={navigateToProductDetails} />
      )}
      {activePage === 'productDetails' && selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onBack={navigateToDashboard}
          onSelectAccount={navigateToSessionDetails}
        />
      )}
      {activePage === 'sessionDetails' && selectedAccount && (
        <SessionDetails
          account={selectedAccount}
          onBack={() => setActivePage('productDetails')}
        />
      )}
    </div>
  );
}

export default App;
