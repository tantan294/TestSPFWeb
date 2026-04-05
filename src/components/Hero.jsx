import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-item">
        <img src="/images/hero-2.jpg" alt="Sleeveless Dress" />
        <div className="hero-content">
          <span>INSPIRED BY PLAY</span>
          <h2>Sleeveless Dress</h2>
          <button>Shop Save</button>
        </div>
      </div>
      <div className="hero-item">
        <img src="/images/hero-1.jpg" alt="Boys Comfy Styles" />
        <div className="hero-content">
          <span>BUY 1 GET 1 HOLIDAY SALE!</span>
          <h2>Boys Comfy Styles</h2>
          <button>Shop Save</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
