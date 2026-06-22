import { useCartStore } from './store';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const logout = useCartStore((state) => state.logout);
  const cart = useCartStore((state) => state.cart);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8f9fa', padding: '15px', borderRadius: '8px' }}>
        <h2>📊 Dashboard</h2>
        <button onClick={handleLogout} style={{ background: 'red', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
      </div>
      <div style={{ marginTop: '20px' }}>
        <h3>Your Cart Items: {cart.length}</h3>
        {cart.length === 0 ? <p>Cart is empty.</p> : <ul>{cart.map((item) => (<li key={item.id}>{item.title} - ${item.price} x {item.qty}</li>))}</ul>}
      </div>
    </div>
  );
}

export default Dashboard;