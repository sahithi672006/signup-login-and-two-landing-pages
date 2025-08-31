import React, { useState } from 'react';

function SignUp({ goToLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Signed up with Email: ${email}`);
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '40px', borderRadius: '15px', width: '350px', margin: '50px auto', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center' }}>Sign Up</h2>
      <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }} onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={{ padding: '10px', fontSize: '16px' }} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ padding: '10px', fontSize: '16px' }} />
        <button type="submit" style={{ padding: '10px', fontSize: '16px', cursor: 'pointer' }}>Sign Up</button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '15px' }}>
        Already have an account? <button onClick={goToLogin} style={{ cursor: 'pointer', color: 'blue', border: 'none', background: 'none' }}>Login</button>
      </p>
    </div>
  );
}

export default SignUp;
