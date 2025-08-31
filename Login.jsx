import React, { useState } from 'react';

function Login({ goToSignUp }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Logged in with Email: ${email}`);
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '40px', borderRadius: '15px', width: '350px', margin: '50px auto', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center' }}>Login</h2>
      <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }} onSubmit={handleLogin}>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={{ padding: '10px', fontSize: '16px' }} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ padding: '10px', fontSize: '16px' }} />
        <button type="submit" style={{ padding: '10px', fontSize: '16px', cursor: 'pointer' }}>Login</button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '15px' }}>
        Don't have an account? <button onClick={goToSignUp} style={{ cursor: 'pointer', color: 'blue', border: 'none', background: 'none' }}>Sign Up</button>
      </p>
    </div>
  );
}

export default Login;
