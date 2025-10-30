# ☕ CafeHub - Modern Cafe Management System

A full-stack cafe management system built with React and Node.js, featuring a modern Starbucks-inspired design.

## 🚀 Features

### Customer Features
- **Modern UI/UX**: Starbucks-inspired design with smooth animations
- **User Authentication**: Secure login and registration system
- **Menu Browsing**: Browse coffee and food items by category
- **Shopping Cart**: Add items to cart with quantity management
- **Order Placement**: Place orders with customer information
- **Order Tracking**: View order history and status updates

### Admin Features
- **Dashboard**: Overview of sales, orders, and customers
- **Order Management**: View and update order status (pending → preparing → completed)
- **Real-time Stats**: Track total orders, revenue, and customer count
- **Menu Management**: Add and manage menu items (expandable)

### Technical Features
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Updates**: Live order status updates
- **Secure Authentication**: JWT-based authentication system
- **SQLite Database**: Lightweight database for easy setup
- **Modern Stack**: React 18, Node.js, Express, SQLite

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Modern icon library
- **CSS3** - Custom styling with modern design

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📦 Installation & Setup

### Quick Start (Windows)
1. **Download/Clone** the project
2. **Double-click** `start.bat` to automatically install dependencies and start both servers
3. **Open browser** to `http://localhost:3000`

### Manual Setup

#### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

#### Backend Setup
```bash
cd backend
npm install
npm start
```

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## 🔐 Default Login Credentials

### Admin Account
- **Email**: admin@cafe.com
- **Password**: admin123

### Customer Account
- Register a new account or use the registration form

## 📱 Usage Guide

### For Customers
1. **Browse Menu**: View available coffee and food items
2. **Add to Cart**: Click on items to add them to your cart
3. **Place Order**: Fill in your details and place the order
4. **Track Orders**: View your order history and status

### For Admins
1. **Login**: Use admin credentials to access the admin panel
2. **View Dashboard**: Monitor sales, orders, and customer statistics
3. **Manage Orders**: Update order status from pending to completed
4. **Track Performance**: View real-time business metrics

## 🎨 Design Features

- **Modern Color Scheme**: Green gradient inspired by Starbucks
- **Responsive Layout**: Adapts to all screen sizes
- **Smooth Animations**: Hover effects and transitions
- **Professional Typography**: Inter font family
- **High-Quality Images**: Unsplash coffee images
- **Intuitive Navigation**: Easy-to-use interface

## 📊 Database Schema

### Users Table
- id, name, email, password, role, created_at

### Menu Items Table
- id, name, description, price, category, image, available, created_at

### Orders Table
- id, user_id, items, total, status, customer_name, customer_phone, created_at

## 🔧 Configuration

### Environment Variables (Optional)
Create `.env` files for custom configuration:

**Backend (.env)**
```
PORT=5000
JWT_SECRET=your_jwt_secret_key
DB_PATH=./cafe.db
```

**Frontend (.env)**
```
REACT_APP_API_URL=http://localhost:5000
```

## 🚀 Deployment

### Backend Deployment
1. Upload backend files to your server
2. Install dependencies: `npm install`
3. Start the server: `npm start`

### Frontend Deployment
1. Build the project: `npm run build`
2. Upload the `build` folder to your web server
3. Configure your web server to serve the React app

## 📈 Future Enhancements

- **Payment Integration**: Stripe/PayPal integration
- **Real-time Notifications**: WebSocket for live updates
- **Inventory Management**: Stock tracking and alerts
- **Analytics Dashboard**: Advanced reporting and charts
- **Mobile App**: React Native mobile application
- **Multi-location Support**: Support for multiple cafe branches

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues:

1. **Check the console** for error messages
2. **Verify dependencies** are installed correctly
3. **Ensure ports 3000 and 5000** are available
4. **Check Node.js version** (v14+ required)

## 📞 Contact

For questions or support, please create an issue in the repository.

---

**Enjoy your coffee! ☕**