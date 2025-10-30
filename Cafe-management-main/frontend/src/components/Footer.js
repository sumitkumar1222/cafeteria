import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-brand">
              <Coffee size={32} />
              <span>CafeHub</span>
            </div>
            <p>Premium coffee experience crafted with passion. Your daily dose of happiness starts here.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/locations">Locations</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contact Info</h3>
            <div className="contact-item">
              <MapPin size={16} />
              <span>New Delhi, India</span>
            </div>
            <div className="contact-item">
              <Phone size={16} />
              <span>+91 98765 43210</span>
            </div>
            <div className="contact-item">
              <Mail size={16} />
              <span>nipunrajput212@gmail.com</span>
            </div>
          </div>

          <div className="footer-section">
            <h3>Hours</h3>
            <div className="hours-item">
              <Clock size={16} />
              <div>
                <p>Mon - Fri: 6:00 AM - 10:00 PM</p>
                <p>Sat - Sun: 7:00 AM - 11:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 CafeHub. Developed by Nipun Kumar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;