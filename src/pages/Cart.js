import React from 'react';
import { Link } from 'react-router-dom';

function Cart({ cartItems, removeFromCart, updateQuantity }) {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h2>Your Cart is Empty</h2>
        <p>Add some delicious items from our menu!</p>
        <Link to="/menu" className="btn btn-primary" style={{ marginTop: '1rem' }}>Browse Menu</Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      {cartItems.map(item => (
        <div key={item.id} className="cart-item">
          <div>
            <h4>{item.name}</h4>
            <p>${item.price.toFixed(2)} each</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
              style={{ width: '60px', padding: '0.5rem' }}
            />
            <p>${(item.price * item.quantity).toFixed(2)}</p>
            <button className="btn btn-secondary" onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}
      <div className="cart-summary">
        Total: ${total.toFixed(2)}
      </div>
      <Link to="/checkout" className="btn btn-primary" style={{ marginTop: '1rem', display: 'block', textAlign: 'center' }}>
        Proceed to Checkout
      </Link>
    </div>
  );
}

export default Cart;
