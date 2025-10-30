import React from 'react';
import { Award, Users, Coffee, Heart } from 'lucide-react';
import './About.css';

const About = () => {
  const stats = [
    { icon: <Coffee size={32} />, number: '50K+', label: 'Cups Served' },
    { icon: <Users size={32} />, number: '10K+', label: 'Happy Customers' },
    { icon: <Award size={32} />, number: '15+', label: 'Awards Won' },
    { icon: <Heart size={32} />, number: '5+', label: 'Years Experience' }
  ];

  return (
    <div className="about-page">
      <div className="container">
        <div className="about-hero">
          <h1>About CafeHub</h1>
          <p>Crafting exceptional coffee experiences since 2019</p>
        </div>

        <div className="about-content">
          <div className="about-story">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Founded in 2019 by passionate coffee enthusiast Nipun Kumar, CafeHub began as a dream 
                to create the perfect coffee experience. What started as a small neighborhood cafe has 
                grown into a beloved destination for coffee lovers across the city.
              </p>
              <p>
                We believe that great coffee brings people together. Every cup we serve is crafted with 
                premium beans sourced directly from farmers, ensuring both quality and sustainability. 
                Our skilled baristas are trained to create not just beverages, but moments of joy.
              </p>
              <p>
                At CafeHub, we're more than just a coffee shop - we're a community hub where friends 
                meet, ideas are born, and memories are made over the perfect cup of coffee.
              </p>
            </div>
            <div className="story-image">
              <img src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=600&h=400&fit=crop" alt="Coffee shop interior" />
            </div>
          </div>

          <div className="stats-section">
            <h2>Our Impact</h2>
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-icon">{stat.icon}</div>
                  <h3>{stat.number}</h3>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="values-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <h3>Quality First</h3>
                <p>We source only the finest beans and use premium equipment to ensure every cup meets our high standards.</p>
              </div>
              <div className="value-card">
                <h3>Community Focus</h3>
                <p>We're committed to supporting local communities and creating spaces where people can connect.</p>
              </div>
              <div className="value-card">
                <h3>Sustainability</h3>
                <p>We work directly with farmers and use eco-friendly practices to protect our planet.</p>
              </div>
              <div className="value-card">
                <h3>Innovation</h3>
                <p>We continuously explore new brewing methods and flavors to enhance your coffee experience.</p>
              </div>
            </div>
          </div>

          <div className="team-section">
            <h2>Meet Our Founder</h2>
            <div className="founder-card">
              <div className="founder-image">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face" alt="Nipun Kumar" />
              </div>
              <div className="founder-info">
                <h3>Nipun Kumar</h3>
                <p className="founder-title">Founder & CEO</p>
                <p>
                  "My passion for coffee started during my college days when I realized that great coffee 
                  could transform an ordinary moment into something special. CafeHub is my way of sharing 
                  that magic with everyone who walks through our doors."
                </p>
                <p className="founder-contact">nipunrajput212@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;