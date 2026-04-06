import React from 'react';
import './Footer.css';
import { FaInstagram, FaTiktok, FaYoutube, FaTwitter, FaFacebookF, FaHeart, FaCcVisa, FaCcMastercard, FaCcDiscover, FaCcAmex, FaPaypal } from 'react-icons/fa';

const Footer = () => {
  return (
    <div className="footer-container">
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-column">
            <h4>UMINO</h4>
            <p>268 St, South New York/NY 98944, United States</p>
            <p>+222-1800-2628</p>
            <p>blueskytechcompany@gmail.com</p>
            <div className="social-icons">
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaTiktok /></a>
              <a href="#"><FaYoutube /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaFacebookF /></a>
            </div>
            <div className="follow-shop">
              <FaHeart />
              <span>Follow on <strong>shop</strong></span>
            </div>
          </div>
          <div className="footer-column">
            <h4>HOT CATEGORIES</h4>
            <ul>
              <li><a href="#">Special Offers</a></li>
              <li><a href="#">Performance</a></li>
              <li><a href="#">T-shirts</a></li>
              <li><a href="#">Underwear</a></li>
              <li><a href="#">Top Brands</a></li>
              <li><a href="#">Online Exclusive</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>CUSTOMER SERVICE</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Refund Policy</a></li>
              <li><a href="#">Shipping & Return</a></li>
              <li><a href="#">Term & Conditions</a></li>
              <li><a href="#">Advanced Search</a></li>
              <li><a href="#">Theme FAQs</a></li>
              <li><a href="#">Store Locations</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>SIGN UP TO NEWSLETTER</h4>
            <p>Enter your email address to get $10 off your first order and free shipping. Updates information on Sales and Offers.</p>
            <form>
              <input type="email" placeholder="Enter your email..." />
              <button type="submit">SUBSCRIBE</button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-locale">
            <span>English</span>
            <span>United States (USD $)</span>
          </div>
          <div className="footer-copyright">
            <p>© 2023 Umino Store. All Rights Reserved.</p>
          </div>
          <div className="payment-icons">
            <FaCcVisa />
            <FaCcMastercard />
            <FaCcDiscover />
            
            <FaCcAmex />
            <FaPaypal />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
