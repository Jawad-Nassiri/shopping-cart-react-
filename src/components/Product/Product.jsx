import "./Product.css";
import React from "react";
import { FaShoppingCart } from "react-icons/fa";

export default class Product extends React.Component {

  render() {
    const { id, img, title, desc, price } = this.props;
    return (
      <div className="product-card">
        <div className="product-image">
          <img src={img} alt="placeholder" />
        </div>
        <div className="product-content">
          <h3 className="product-name">{title}</h3>
          <p className="product-description">{desc}</p>
          <div className="product-footer">
            <span className="product-price">{price}</span>
            <button className="add-to-cart-btn" onClick={() => this.props.addToCart(id, img, title, desc, price)}>
              <FaShoppingCart size={18}/>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    );
  }
}
