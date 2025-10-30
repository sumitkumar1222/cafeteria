import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { Users, ShoppingBag, DollarSign, Clock, CheckCircle, Package, Bell } from 'lucide-react';
import axios from 'axios';
import './AdminPanel.css';

const AdminPanel = () => {
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const [stats, setStats] = useState({});
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchStats();
      fetchOrders();
    }
  }, [user]);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/admin/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await axios.get('/api/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`/api/orders/${orderId}/status`, { status: newStatus });
      
      let message = '';
      switch (newStatus) {
        case 'preparing':
          message = 'Order moved to preparation';
          break;
        case 'completed':
          message = 'Order marked as completed';
          break;
        case 'cancelled':
          message = 'Order has been cancelled';
          break;
        default:
          message = 'Order status updated';
      }
      
      addNotification(message, 'success');
      fetchOrders(); // Refresh orders
      
      // Add to admin notifications
      const newNotif = {
        id: Date.now(),
        message: `Order #${orderId.slice(-8)} ${message.toLowerCase()}`,
        time: new Date().toLocaleTimeString(),
        type: newStatus
      };
      setNotifications(prev => [newNotif, ...prev.slice(0, 4)]);
      
    } catch (error) {
      console.error('Error updating order status:', error);
      addNotification('Failed to update order status', 'error');
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="admin-page">
        <div className="container">
          <div className="access-denied">
            <h2>Access Denied</h2>
            <p>You need admin privileges to access this page.</p>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  const pendingOrders = orders.filter(order => order.status === 'pending');
  const preparingOrders = orders.filter(order => order.status === 'preparing');

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-header">
          <div className="admin-title">
            <h1>Admin Dashboard</h1>
            <p>Manage your cafe operations and monitor performance</p>
          </div>
          <div className="admin-notifications">
            <div className="notification-bell">
              <Bell size={24} />
              {notifications.length > 0 && (
                <span className="notification-badge">{notifications.length}</span>
              )}
            </div>
            {notifications.length > 0 && (
              <div className="admin-notification-dropdown">
                <h4>Recent Activity</h4>
                {notifications.map(notif => (
                  <div key={notif.id} className="admin-notification-item">
                    <p>{notif.message}</p>
                    <span>{notif.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <ShoppingBag size={32} />
            </div>
            <div className="stat-content">
              <h3>{stats.totalOrders || 0}</h3>
              <p>Total Orders</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <DollarSign size={32} />
            </div>
            <div className="stat-content">
              <h3>${(stats.totalRevenue || 0).toFixed(2)}</h3>
              <p>Total Revenue</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <Clock size={32} />
            </div>
            <div className="stat-content">
              <h3>{stats.pendingOrders || 0}</h3>
              <p>Pending Orders</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <Users size={32} />
            </div>
            <div className="stat-content">
              <h3>{stats.totalCustomers || 0}</h3>
              <p>Total Customers</p>
            </div>
          </div>
        </div>

        {/* Order Management */}
        <div className="admin-sections">
          {/* Pending Orders */}
          <div className="admin-section">
            <h2>Pending Orders ({pendingOrders.length})</h2>
            {pendingOrders.length === 0 ? (
              <div className="no-orders">
                <p>No pending orders</p>
              </div>
            ) : (
              <div className="orders-grid">
                {pendingOrders.map(order => (
                  <div key={order.id} className="admin-order-card">
                    <div className="order-header">
                      <h3>Order #{order.id.slice(-8)}</h3>
                      <span className="order-time">
                        {new Date(order.created_at).toLocaleTimeString()}
                      </span>
                    </div>
                    
                    <div className="order-customer">
                      <p><strong>{order.customer_name}</strong></p>
                      <p>{order.customer_phone}</p>
                    </div>
                    
                    <div className="order-items-summary">
                      {order.items.map((item, index) => (
                        <div key={index} className="item-summary">
                          <span>{item.quantity}x {item.name}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="order-actions">
                      <div className="order-total">
                        <strong>${order.total.toFixed(2)}</strong>
                      </div>
                      <div className="action-buttons">
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => updateOrderStatus(order.id, 'preparing')}
                        >
                          <Package size={16} />
                          Start Preparing
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => updateOrderStatus(order.id, 'cancelled')}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Preparing Orders */}
          <div className="admin-section">
            <h2>Preparing Orders ({preparingOrders.length})</h2>
            {preparingOrders.length === 0 ? (
              <div className="no-orders">
                <p>No orders being prepared</p>
              </div>
            ) : (
              <div className="orders-grid">
                {preparingOrders.map(order => (
                  <div key={order.id} className="admin-order-card preparing">
                    <div className="order-header">
                      <h3>Order #{order.id.slice(-8)}</h3>
                      <span className="order-time">
                        {new Date(order.created_at).toLocaleTimeString()}
                      </span>
                    </div>
                    
                    <div className="order-customer">
                      <p><strong>{order.customer_name}</strong></p>
                      <p>{order.customer_phone}</p>
                    </div>
                    
                    <div className="order-items-summary">
                      {order.items.map((item, index) => (
                        <div key={index} className="item-summary">
                          <span>{item.quantity}x {item.name}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="order-actions">
                      <div className="order-total">
                        <strong>${order.total.toFixed(2)}</strong>
                      </div>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => updateOrderStatus(order.id, 'completed')}
                      >
                        <CheckCircle size={16} />
                        Mark Complete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;