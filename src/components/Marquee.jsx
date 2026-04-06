import React from 'react';
import './Marquee.css';
import { FiGift } from 'react-icons/fi';

const Marquee = () => {
  const items = [
    "Great-free returns product within 10 days",
    "Subscribe and get 10% off your first purchase"
  ];

  const marqueeItems = [...items, ...items, ...items, ...items, ...items, ...items, ...items, ...items, ...items, ...items, ...items, ...items, ...items];

  return (
    <div className="marquee-container">
      <div className="marquee-content">
        {marqueeItems.map((item, index) => (
          <span key={index} className="marquee-item">
            <FiGift style={{ marginRight: '10px' }} /> {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
