import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <div className="hero">
        <h1>Welcome to Our Restaurant</h1>
        <p>Experience delicious food delivered to your doorstep</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/menu" className="btn btn-primary">Browse Menu</Link>
          <Link to="/menu" className="btn btn-secondary">Order Now</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
