import React from 'react';
import './FeaturedCollections.css';

const collections = [
  { name: 'Clothing', image: '/images/collection-4.jpg' },
  { name: 'Sunglasses', image: '/images/collection-1.jpg' },
  { name: 'Bags', image: '/images/collection-3.jpg' },
  { name: 'Sneaker', image: '/images/collection-2.jpg' },
];

const FeaturedCollections = () => {
  return (
    <section className="featured-collections">
      <h2>Featured Collections</h2>
      <p>Elevate your style with our chic featured collection—where fashion meets flair effortlessly.</p>
      <div className="collections-grid">
        <div className="collection-item large">
          <img src={collections[0].image} alt={collections[0].name} />
          <button>{collections[0].name}</button>
        </div>
        <div className="collection-item-right">
            <div className="collection-item small">
                <img src={collections[1].image} alt={collections[1].name} />
                <button>{collections[1].name}</button>
            </div>
            <div className="collection-item small">
                <img src={collections[2].image} alt={collections[2].name} />
                <button>{collections[2].name}</button>
            </div>
        </div>
        <div className="collection-item large">
          <img src={collections[3].image} alt={collections[3].name} />
          <button>{collections[3].name}</button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
