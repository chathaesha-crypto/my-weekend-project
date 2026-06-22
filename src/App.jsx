import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from './services/api';
import { useCartStore } from './store';
import AddProductForm from './AddProductForm';

// ------ Product Card (Andar hi Add to Cart button bhi hai) ------
function ProductCard({ product }) {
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
}

// ------ Main App ------
function App() {
  // React Query se data laao
  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  // Zustand store se cart count lo
  const cart = useCartStore((state) => state.cart);
  const cartCount = cart.reduce((total, item) => total + item.qty, 0);

  // Loading
  if (isLoading) {
    return <h1 style={{ textAlign: 'center', marginTop: '50px' }}>⏳ Loading ho raha hai...</h1>;
  }

  // Error
  if (error) {
    return <h1 style={{ textAlign: 'center', color: 'red', marginTop: '50px' }}>❌ Error! API se data nahi aya.</h1>;
  }

  // Success - Data aa gaya
  return (
    <div style={{ padding: '20px' }}>
      {/* Cart Counter */}
      <div style={{ textAlign: 'right', fontSize: '20px', marginBottom: '10px', background: '#f8f9fa', padding: '10px', borderRadius: '8px' }}>
        🛍️ Cart Items: <b>{cartCount}</b> 
        <button onClick={() => useCartStore.getState().clearCart()} style={{ marginLeft: '10px', background: 'red', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer' }}>Clear</button>
      </div>
      
      {/* Form (React Hook Form + Zod) */}
      <AddProductForm />

      {/* Products Cards */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default App;