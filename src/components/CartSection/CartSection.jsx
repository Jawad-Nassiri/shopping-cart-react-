import "./CartSection.css";
import React from "react";
import { FaTrashAlt } from "react-icons/fa";

export default class CartSection extends React.Component {
  render() {
    const { productsData } = this.props;

    return (
      <div className="cart-section">
        <h2 className="cart-title">Your Cart</h2>

        <div className="cart-items">
          {productsData.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.img} alt="Product" className="cart-item-image" />
              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.title}</h3>
                <p className="cart-item-price">{item.price}</p>
              </div>
              <button className="remove-btn" onClick={() => this.props.onRemove(item.id)}>
                <FaTrashAlt size={16} />
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }
}
