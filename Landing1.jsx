import React from 'react';

function Landing1({ goToNext, goToSignUp }) {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header */}
      <header style={{ backgroundColor: '#4CAF50', color: 'white', padding: '20px', textAlign: 'center' }}>
        <h1>Welcome to Our Website</h1>
        <p>Discover amazing features and join us today!</p>
      </header>

      {/* Main Section */}
      <main style={{ padding: '50px', textAlign: 'center' }}>
        <h2>Our Services</h2>
        <p>We provide top-notch solutions for your needs.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px' }}>
          <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '10px', width: '200px' }}>
            <h3>Service 1</h3>
            <p>High quality service description goes here.</p>
          </div>
          <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '10px', width: '200px' }}>
            <h3>Service 2</h3>
            <p>High quality service description goes here.</p>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ marginTop: '40px' }}>
          <button onClick={goToNext} style={{ padding: '10px 20px', fontSize: '16px', margin: '10px' }}>
            Go to Landing Page 2
          </button>
          <button onClick={goToSignUp} style={{ padding: '10px 20px', fontSize: '16px', margin: '10px' }}>
            Sign Up Now
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer style={{ backgroundColor: '#333', color: 'white', padding: '20px', textAlign: 'center' }}>
        <p>&copy; 2025 Your Company. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Landing1;
