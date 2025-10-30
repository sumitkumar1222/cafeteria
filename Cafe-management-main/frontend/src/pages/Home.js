import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Star, Clock, Award, ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  const features = [
    {
      icon: <Coffee size={48} />,
      title: 'Premium Coffee',
      description: 'Freshly roasted beans from around the world, expertly crafted into perfect cups.'
    },
    {
      icon: <Clock size={48} />,
      title: 'Quick Service',
      description: 'Fast and efficient service without compromising on quality or taste.'
    },
    {
      icon: <Award size={48} />,
      title: 'Award Winning',
      description: 'Recognized for excellence in coffee quality and customer service.'
    }
  ];

  const testimonials = [
    {
      name: 'Nipun Kumar',
      rating: 5,
      comment: 'The best coffee in town! Amazing atmosphere and friendly staff.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Nipun Kumar',
      rating: 5,
      comment: 'Love the variety of drinks and the cozy environment. Perfect for work!',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Nipun Kumar',
      rating: 5,
      comment: 'Exceptional quality and service. My go-to place for morning coffee.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1920&h=1080&fit=crop" 
            alt="Coffee shop interior"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Welcome to <span className="brand-text">CafeHub</span>
            </h1>
            <p className="hero-subtitle">
              Experience the perfect blend of premium coffee, cozy atmosphere, and exceptional service. 
              Your daily dose of happiness starts here.
            </p>
            <div className="hero-actions">
              <Link to="/menu" className="btn btn-primary btn-large">
                Explore Menu
                <ArrowRight size={20} />
              </Link>
              <Link to="/register" className="btn btn-secondary btn-large">
                Join Us Today
              </Link>
            </div>
            <div className="website-credit">
              <p className="credit-text">Website created by <strong>Nipun Kumar</strong></p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose CafeHub?</h2>
            <p>Discover what makes us the perfect choice for coffee lovers</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="menu-preview">
        <div className="container">
          <div className="section-header">
            <h2>Popular Items</h2>
            <p>Taste our most loved coffee creations</p>
          </div>
          <div className="menu-items-grid">
            <div className="menu-item-card">
              <img src="https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop" alt="Cappuccino" />
              <div className="menu-item-content">
                <h3>Signature Cappuccino</h3>
                <p>Rich espresso with perfectly steamed milk foam</p>
                <span className="price">$4.25</span>
              </div>
            </div>
            <div className="menu-item-card">
              <img src="https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400&h=300&fit=crop" alt="Latte" />
              <div className="menu-item-content">
                <h3>Vanilla Latte</h3>
                <p>Smooth espresso with steamed milk and vanilla</p>
                <span className="price">$4.75</span>
              </div>
            </div>
            <div className="menu-item-card">
              <img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop" alt="Frappuccino" />
              <div className="menu-item-content">
                <h3>Caramel Frappuccino</h3>
                <p>Blended iced coffee with caramel sweetness</p>
                <span className="price">$5.25</span>
              </div>
            </div>
          </div>
          <div className="text-center">
            <Link to="/menu" className="btn btn-primary">
              View Full Menu
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2>What Our Customers Say</h2>
            <p>Real reviews from real coffee lovers</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-header">
                  <img src={testimonial.image} alt={testimonial.name} />
                  <div>
                    <h4>{testimonial.name}</h4>
                    <div className="rating">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
                <p>"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Experience CafeHub?</h2>
            <p>Join thousands of satisfied customers and discover your new favorite coffee spot.</p>
            <div className="cta-actions">
              <Link to="/register" className="btn btn-primary btn-large">
                Get Started
              </Link>
              <Link to="/menu" className="btn btn-secondary btn-large">
                Browse Menu
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;