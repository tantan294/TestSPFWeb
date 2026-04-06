import React, { useState } from 'react';
import './Header.css';
import { FiSearch, FiUser, FiClock, FiHeart, FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header-container">
      <div className="header">
        <div className="logo">
          <a href="/">UMINO</a>
        </div>
        <nav className={`navigation ${isMenuOpen ? 'active' : ''}`}>
          <ul>
            <li><a href="/home">Home</a><span className="dropdown-arrow"></span></li>
            <li><a href="/shop">Shop</a><span className="dropdown-arrow"></span></li>
            <li><a href="/products">Products</a><span className="dropdown-arrow"></span></li>
            <li><a href="/pages">Pages</a><span className="dropdown-arrow"></span></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/sale">Sale</a></li>
            <li><a href="/buy-umino">Buy Umino!</a></li>
          </ul>
        </nav>
        <div className="header-icons">
          <a href="/search"><FiSearch /></a>
          <a href="/user"><FiUser /></a>
          <a href="/history"><FiClock /></a>
          <a href="/wishlist"><FiHeart /></a>
          <a href="/cart">
            <FiShoppingCart />
            <span className="cart-count">2</span>
          </a>
          <button className="menu-toggle" onClick={toggleMenu}>
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
