import React from 'react';
import './NewArrivals.css';
import { FaStar } from 'react-icons/fa';

const products = [
  { name: 'Square Textured Striped', price: '$150.00', oldPrice: '$200.00', image: '/images/arrival-1.jpg', tag: 'Sold Out', rating: 5, colors: ['#000080', '#ff0000', '#f5f5dc'] },
  { name: 'Square Textured Striped', price: '$150.00', oldPrice: '$400.00', image: '/images/arrival-2.jpg', rating: 5, colors: ['#d3d3d3', '#808080', '#add8e6'], sale: true },
  { name: 'Square Textured Striped', price: '$150.00', image: '/images/arrival-3.jpg', new: true, rating: 5, colors: ['#006400', '#a52a2a', '#f5f5dc'] },
  { name: 'Square Textured Striped', price: '$150.00', image: '/images/arrival-4.jpg', rating: 5, colors: ['#006400', '#a52a2a', '#f5f5dc'] },
];

const NewArrivals = () => {
  return (
    <section className="new-arrivals">
      <h2>New Arrivals</h2>
      <p>Here's some of our new arrivals products people are in love with.</p>
      <div className="products-grid">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
              {product.tag && <span className={`tag ${product.new ? 'new' : ''}`}>{product.tag}</span>}
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="price">
                {product.sale ? <span className="sale-price">{product.price}</span> : product.price} {product.oldPrice && <span className="old-price">{product.oldPrice}</span>}
              </p>
              <div className="product-rating">
                {[...Array(product.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <div className="product-colors">
                {product.colors.map((color, i) => (
                  <span key={i} className="color-swatch" style={{ backgroundColor: color }}></span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
