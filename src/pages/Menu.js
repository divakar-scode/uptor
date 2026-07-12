import React, { useState, useEffect } from 'react';
import MenuItem from '../components/MenuItem';
import menuData from '../data/menu.json';

function Menu({ addToCart }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(menuData);
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem' }}>Our Menu</h2>
      <div className="menu-container">
        {items.map(item => (
          <MenuItem key={item.id} item={item} onAddToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default Menu;
