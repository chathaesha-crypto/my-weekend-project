import React, { useState, useEffect } from 'react';

// 📞 API se data laane ka function
const fetchAllProducts = async () => {
  const response = await fetch('https://fakestoreapi.com/products');
  if (!response.ok) throw new Error('Network error');
  const data = await response.json();
  return data;
};

// 🃏 Ek product ka card
const ProductCard = ({ product }) => {
  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '10px', padding: '15px', margin: '10px', display: 'inline-block', width: '200px', backgroundColor:'#fff' }}>
      <img src={product.image} alt={product.title} style={{ width: '100%', height: '150px', objectFit: 'contain' }} />
      <h4>{product.title.slice(0, 20)}...</h4>
      <p><b>${product.price}</b></p>
      <p>⭐ {product.rating?.rate}</p>
    </div>
  );
};

// 🏠 Main App component
function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        const data = await fetchAllProducts();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError('Internet ya API mein problem hai 😢');
        setLoading(false);
      }
    };
    getData();
  }, []);

  // ⏳ Loading
  if (loading) return <h1 style={{textAlign:'center', marginTop:'50px'}}>⏳ Loading... Ruko zara!</h1>;
  
  // ❌ Error
  if (error) return <h1 style={{textAlign:'center', color:'red', marginTop:'50px'}}>❌ {error}</h1>;
  
  // 📭 No data
  if (products.length === 0) return <h1 style={{textAlign:'center', marginTop:'50px'}}>📭 Koi product nahi mila</h1>;

  // ✅ Products dikhana
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1 style={{ borderBottom: '3px solid blue', display: 'inline-block', paddingBottom: '10px' }}>
        🛍️ Mere Products
      </h1>
      <div style={{ marginTop: '20px' }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default App;