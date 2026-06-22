import React, { useCallback } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from './services/api';
import { useCartStore } from './store';
import Login from './Login';
import Dashboard from './Dashboard';
import AuthGuard from './AuthGuard';
import AddProductForm from './AddProductForm';

// ProductCard - React.memo ne wrap kiya hai
const ProductCard = React.memo(({ product }) => {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', margin: '10px', width: '200px', textAlign: 'center' }}>
      <img src={product.image} alt={product.title} style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
      <h4 style={{ fontSize: '14px' }}>{product.title.slice(0, 20)}...</h4>
      <p style={{ fontWeight: 'bold', color: 'green' }}>${product.price}</p>
      <button 
        onClick={() => addToCart(product)} 
        style={{ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}
      >
        🛒 Add to Cart
      </button>
    </div>
  );
});

function Home() {
  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  const cart = useCartStore((state) => state.cart);
  const cartCount = cart.reduce((total, item) => total + item.qty, 0);
  const isAuthenticated = useCartStore((state) => state.isAuthenticated);

  // useCallback - function ko stable rakhta hai
  const handleClearCart = useCallback(() => {
    useCartStore.getState().clearCart();
  }, []);

  if (isLoading) return <h1>⏳ Loading...</h1>;
  if (error) return <h1>❌ Error!</h1>;

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <Link to="/">🏠 Home</Link>
        <Link to="/dashboard">📊 Dashboard</Link>
        {isAuthenticated ? <Link to="/login" onClick={() => useCartStore.getState().logout()}>🚪 Logout</Link> : null}
      </div>
      <div style={{ textAlign: 'right', fontSize: '20px', marginBottom: '10px', background: '#f8f9fa', padding: '10px', borderRadius: '8px' }}>
        🛍️ Cart Items: <b>{cartCount}</b>
        <button 
          onClick={handleClearCart} 
          style={{ marginLeft: '10px', background: 'red', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer' }}
        >
          Clear
        </button>
      </div>
      <AddProductForm />
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<AuthGuard><Dashboard /></AuthGuard>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;