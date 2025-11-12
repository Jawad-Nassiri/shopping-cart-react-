import { FaShoppingCart } from "react-icons/fa";
import { Component } from "react";
import './Header.css';

export default class Header extends Component {
  render() {
    return (
         
        <header className="header">
          <div className="header-container">
            <div className="header-content">
              <div className="logo-section">
                <FaShoppingCart size={32} />
                <h1 className="logo-text">ShopEasy</h1>
              </div>
              
              <div className="right-section">
                <nav className="nav">
                  <a href="#">Home</a>
                  <a href="#">Products</a>
                  <a href="#">About</a>
                </nav>
                
                <div className="cart-icon-wrapper">
                  <FaShoppingCart size={24} />
                  <span className="cart-badge">0</span>
                </div>
              </div>
            </div>
          </div>
        </header>
    );
  }
}
