import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Clock, Navigation, MapIcon } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';
import './Locations.css';

const Locations = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [nearestStore, setNearestStore] = useState(null);
  const [locationPermission, setLocationPermission] = useState('prompt');
  const { addNotification } = useNotification();

  const locations = [
    {
      id: 1,
      name: 'CafeHub Chandigarh',
      address: 'SCO 345-346, Sector 17-D, Chandigarh 160017',
      phone: '+91 62841 95734',
      hours: 'Mon-Fri: 6AM-10PM, Sat-Sun: 7AM-11PM',
      lat: 30.7333,
      lng: 76.7794,
      image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'CafeHub Connaught Place',
      address: 'Block A, Connaught Place, New Delhi 110001',
      phone: '+91 98765 43210',
      hours: 'Mon-Fri: 6AM-10PM, Sat-Sun: 7AM-11PM',
      lat: 28.6329,
      lng: 77.2197,
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'CafeHub Khan Market',
      address: '15, Khan Market, New Delhi 110003',
      phone: '+91 98765 43211',
      hours: 'Mon-Fri: 7AM-9PM, Sat-Sun: 8AM-10PM',
      lat: 28.5984,
      lng: 77.2319,
      image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      name: 'CafeHub Cyber City',
      address: 'DLF Cyber City, Gurgaon 122002',
      phone: '+91 98765 43212',
      hours: 'Mon-Fri: 6AM-11PM, Sat-Sun: 7AM-11PM',
      lat: 28.4949,
      lng: 77.0869,
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop'
    }
  ];

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      setLocationPermission('requesting');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userPos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(userPos);
          findNearestStore(userPos);
          setLocationPermission('granted');
          addNotification('Location found! Showing nearest cafe.', 'success');
        },
        (error) => {
          setLocationPermission('denied');
          if (error.code === error.PERMISSION_DENIED) {
            addNotification('Location access denied. Please enable location services.', 'warning');
          } else {
            addNotification('Unable to get your location. Showing all locations.', 'info');
          }
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000
        }
      );
    } else {
      addNotification('Geolocation is not supported by this browser.', 'warning');
    }
  };

  const findNearestStore = (userPos) => {
    let nearest = locations[0];
    let minDistance = calculateDistance(userPos, locations[0]);

    locations.forEach(location => {
      const distance = calculateDistance(userPos, location);
      if (distance < minDistance) {
        minDistance = distance;
        nearest = location;
      }
    });

    setNearestStore({ ...nearest, distance: minDistance.toFixed(1) });
  };

  const calculateDistance = (pos1, pos2) => {
    const R = 6371; // Earth's radius in km
    const dLat = (pos2.lat - pos1.lat) * Math.PI / 180;
    const dLng = (pos2.lng - pos1.lng) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(pos1.lat * Math.PI / 180) * Math.cos(pos2.lat * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const getDirections = (location) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${location.lat},${location.lng}`;
    window.open(url, '_blank');
  };

  return (
    <div className="locations-page">
      <div className="container">
        <div className="locations-hero">
          <h1>Our Locations</h1>
          <p>Find a CafeHub near you and enjoy premium coffee experience</p>
        </div>

        {nearestStore && (
          <div className="nearest-store">
            <h2>Nearest Location</h2>
            <div className="nearest-card">
              <img src={nearestStore.image} alt={nearestStore.name} />
              <div className="nearest-info">
                <h3>{nearestStore.name}</h3>
                <p className="distance">{nearestStore.distance} km away</p>
                <div className="store-details">
                  <div className="detail-item">
                    <MapPin size={16} />
                    <span>{nearestStore.address}</span>
                  </div>
                  <div className="detail-item">
                    <Phone size={16} />
                    <span>{nearestStore.phone}</span>
                  </div>
                  <div className="detail-item">
                    <Clock size={16} />
                    <span>{nearestStore.hours}</span>
                  </div>
                </div>
                <button 
                  className="btn btn-primary"
                  onClick={() => getDirections(nearestStore)}
                >
                  <Navigation size={16} />
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="all-locations">
          <h2>All Locations</h2>
          <div className="locations-grid">
            {locations.map(location => (
              <div key={location.id} className="location-card">
                <img src={location.image} alt={location.name} />
                <div className="location-info">
                  <h3>{location.name}</h3>
                  <div className="location-details">
                    <div className="detail-item">
                      <MapPin size={16} />
                      <span>{location.address}</span>
                    </div>
                    <div className="detail-item">
                      <Phone size={16} />
                      <span>{location.phone}</span>
                    </div>
                    <div className="detail-item">
                      <Clock size={16} />
                      <span>{location.hours}</span>
                    </div>
                  </div>
                  <button 
                    className="btn btn-primary"
                    onClick={() => getDirections(location)}
                  >
                    <Navigation size={16} />
                    Get Directions
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {locationPermission === 'denied' && (
          <div className="location-prompt">
            <div className="location-prompt-content">
              <MapIcon size={48} />
              <h3>Enable Location Services</h3>
              <p>Allow location access to find the nearest CafeHub and get personalized directions.</p>
              <button className="btn btn-primary" onClick={getCurrentLocation}>
                <Navigation size={16} />
                Try Again
              </button>
            </div>
          </div>
        )}

        <div className="interactive-map">
          <h2>Interactive Map</h2>
          <div className="map-container">
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d14006.69989939369!2d77.21802931508236!3d28.63294948240836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m1!5e0!3m2!1sen!2sin!4v1635789012345!5m2!1sen!2sin&q=coffee+shops+near+connaught+place+delhi`}
              width="100%"
              height="500"
              style={{ border: 0, borderRadius: '16px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="CafeHub Locations Map"
            ></iframe>
          </div>
        </div>

        <div className="location-features">
          <h2>What to Expect</h2>
          <div className="features-grid">
            <div className="feature-item">
              <h3>Free WiFi</h3>
              <p>High-speed internet at all locations</p>
            </div>
            <div className="feature-item">
              <h3>Comfortable Seating</h3>
              <p>Perfect for work, study, or relaxation</p>
            </div>
            <div className="feature-item">
              <h3>Fresh Pastries</h3>
              <p>Baked daily at each location</p>
            </div>
            <div className="feature-item">
              <h3>Expert Baristas</h3>
              <p>Trained professionals crafting perfect coffee</p>
            </div>
            <div className="feature-item">
              <h3>Mobile Ordering</h3>
              <p>Order ahead and skip the line</p>
            </div>
            <div className="feature-item">
              <h3>Loyalty Rewards</h3>
              <p>Earn points with every purchase</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Locations;