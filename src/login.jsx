import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from './store';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const login = useCartStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      login();
      navigate('/dashboard');
    } else {
      alert('Invalid login. Use admin/admin123');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '30px', border: '1px solid #ddd', borderRadius: '8px', background: '#f9f9f9' }}>
      <h2 style={{ textAlign: 'center' }}>🔐 Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Username: </label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: '100%', padding: '8px', marginTop: '5px' }} placeholder="admin" />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Password: </label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '8px', marginTop: '5px' }} placeholder="admin123" />
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Login</button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '15px', fontSize: '12px' }}>Use: <b>admin</b> / <b>admin123</b></p>
    </div>
  );
}

export default Login;