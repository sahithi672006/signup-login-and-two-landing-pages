import React from 'react';

function Landing2({ goToPrevious, goToLogin }) {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header */}
      <header style={{ backgroundColor: '#2196F3', color: 'white', padding: '20px', textAlign: 'center' }}>
        <h1>Landing Page 2</h1>
        <p>Explore our advanced features and join us now!</p>
      </header>

      {/* Features Section */}
      <main style={{ padding: '50px', textAlign: 'center' }}>
        <h2>Why Choose Us?</h2>
        <p>We provide unmatched quality and reliability.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px' }}>
          <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '10px', width: '200px' }}>
            <h3>Feature 1</h3>
            <p>Detailed feature description goes here.</p>
          </div>
          <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '10px', width: '200px' }}>
            <h3>Feature 2</h3>
            <p>Detailed feature description goes here.</p>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ marginTop: '40px' }}>
          <button onClick={goToPrevious} style={{ padding: '10px 20px', fontSize: '16px', margin: '10px' }}>
            Go Back to Landing Page 1
          </button>
          <button onClick={goToLogin} style={{ padding: '10px 20px', fontSize: '16px', margin: '10px' }}>
            Login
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

export default Landing2;
