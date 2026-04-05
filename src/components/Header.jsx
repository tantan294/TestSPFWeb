import React, { useState } from 'react';
import './Header.css';
import { FiSearch, FiUser, FiHeart, FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <header className="header">
        <div className="logo">
          <a href="/">UMINO</a>
        </div>
        <nav className={`navigation ${isMenuOpen ? 'active' : ''}`}>
          <ul>
            <li><a href="/home">Home</a></li>
            <li><a href="/shop">Shop</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/pages">Pages</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/sale">Sale</a></li>
            <li><a href="/buy-umino">Buy Umino!</a></li>
          </ul>
        </nav>
        <div className="header-icons">
          <a href="/search"><FiSearch /></a>
          <a href="/user"><FiUser /></a>
          <a href="/wishlist"><FiHeart /></a>
          <a href="/cart">
            <FiShoppingCart />
            <span className="cart-count">2</span>
          </a>
          <button className="menu-toggle" onClick={toggleMenu}>
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </header>
    </>
  );
};

export default Header;
