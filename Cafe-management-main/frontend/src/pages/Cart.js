import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, CreditCard, Smartphone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import axios from 'axios';
import './Cart.css';

const Cart = ({ cartItems, updateCartItem, removeFromCart, clearCart }) => {
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [orderForm, setOrderForm] = useState({
    customerName: user?.name || '',
    customerPhone: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [showPayment, setShowPayment] = useState(false);

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
    } else {
      updateCartItem(itemId, newQuantity);
    }
  };

  const handleInputChange = (e) => {
    setOrderForm({
      ...orderForm,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    if (!user) {
      addNotification('Please login to place an order', 'warning');
      navigate('/login');
      return;
    }

    if (cartItems.length === 0) {
      addNotification('Your cart is empty', 'warning');
      return;
    }

    if (!orderForm.customerName || !orderForm.customerPhone) {
      addNotification('Please fill in all customer details', 'warning');
      return;
    }

    setShowPayment(true);
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <ShoppingBag size={80} />
            <h2>Your cart is empty</h2>
            <p>Add some delicious items from our menu to get started!</p>
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/menu')}
            >
              Browse Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>Your Cart</h1>
          <p>Review your items and place your order</p>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            <h2>Order Items</h2>
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <span className="item-price">${item.price.toFixed(2)}</span>
                </div>
                <div className="quantity-controls">
                  <button
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <div className="item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          <div className="order-summary">
            <div className="summary-card">
              <h2>Order Summary</h2>
              
              <div className="summary-details">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Tax (8%)</span>
                  <span>${(total * 0.08).toFixed(2)}</span>
                </div>
                <div className="summary-row total-row">
                  <span>Total</span>
                  <span>${(total * 1.08).toFixed(2)}</span>
                </div>
              </div>

              <form onSubmit={handlePlaceOrder} className="order-form">
                <h3>Customer Information</h3>
                
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="customerName"
                    value={orderForm.customerName}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    name="customerPhone"
                    value={orderForm.customerPhone}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="(555) 123-4567"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-full"
                  disabled={loading}
                >
                  Proceed to Payment - ${(total * 1.08).toFixed(2)}
                </button>
              </form>
            </div>
          </div>
        </div>

        {showPayment && (
          <div className="payment-modal">
            <div className="payment-content">
              <h2>Payment Method</h2>
              
              <div className="payment-methods">
                <div 
                  className={`payment-option ${paymentMethod === 'card' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('card')}
                >
                  <CreditCard size={24} />
                  <span>Credit/Debit Card</span>
                </div>
                <div 
                  className={`payment-option ${paymentMethod === 'upi' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('upi')}
                >
                  <Smartphone size={24} />
                  <span>UPI Payment</span>
                </div>
              </div>

              <div className="payment-total">
                <strong>Total: ${(total * 1.08).toFixed(2)}</strong>
              </div>

              <div className="payment-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={() => setShowPayment(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={async () => {
                    setLoading(true);
                    
                    // Simulate payment processing
                    await new Promise(resolve => setTimeout(resolve, 2000));
                    
                    try {
                      const orderData = {
                        items: cartItems,
                        total: total * 1.08,
                        customerName: orderForm.customerName,
                        customerPhone: orderForm.customerPhone,
                        paymentMethod: paymentMethod
                      };

                      const response = await axios.post('/api/orders', orderData);
                      
                      if (response.data.orderId) {
                        addNotification('Payment successful! Your order has been placed.', 'success');
                        clearCart();
                        setShowPayment(false);
                        navigate('/orders');
                      }
                    } catch (error) {
                      addNotification('Payment failed. Please try again.', 'error');
                    } finally {
                      setLoading(false);
                    }
                  }}
                  disabled={loading}
                >
                  {loading ? 'Processing...' : `Pay $${(total * 1.08).toFixed(2)}`}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;