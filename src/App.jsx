import "./App.css";
import React from "react";
import Header from "./components/Header/Header";
import Product from "./components/Product/Product";
import placeholder from "./images/image_placeholder.webp";
import CartSection from "./components/CartSection/CartSection";

export default class App extends React.Component {
  constructor() {
    super();

    this.state = {
      productsData: [],
    };

    this.addToCart = this.addToCart.bind(this);
    this.removeProduct = this.removeProduct.bind(this);
  }

  addToCart(id, img, title, desc, price) {
    let newProduct = { id, img, title, desc, price };

    this.setState({ productsData: [...this.state.productsData, newProduct] });

    console.log(this.state.productsData);
  }

  removeProduct(productId) {
    this.setState((prev) => ({
      productsData: prev.productsData.filter((p) => p.id !== productId),
    }));
  }

  render() {
    const products = [
      {
        id: 1,
        title: "Wireless Headphones",
        desc: "Noise-canceling over-ear headphones.",
        price: "$99",
        img: placeholder,
      },
      {
        id: 2,
        title: "Smart Watch",
        desc: "Track fitness and notifications easily.",
        price: "$149",
        img: placeholder,
      },
      {
        id: 3,
        title: "Bluetooth Speaker",
        desc: "Portable speaker with deep bass.",
        price: "$79",
        img: placeholder,
      },
      {
        id: 4,
        title: "Laptop Stand",
        desc: "Ergonomic aluminum laptop stand.",
        price: "$39",
        img: placeholder,
      },
      {
        id: 5,
        title: "Mechanical Keyboard",
        desc: "RGB backlit mechanical keyboard.",
        price: "$89",
        img: placeholder,
      },
      {
        id: 6,
        title: "Wireless Mouse",
        desc: "Smooth and responsive performance.",
        price: "$29",
        img: placeholder,
      },
      {
        id: 7,
        title: "USB-C Hub",
        desc: "Expand your laptop’s connectivity.",
        price: "$49",
        img: placeholder,
      },
      {
        id: 8,
        title: "External SSD",
        desc: "Fast portable 1TB solid state drive.",
        price: "$129",
        img: placeholder,
      },
      {
        id: 9,
        title: "4K Monitor",
        desc: "Ultra-HD 27-inch display for clarity.",
        price: "$299",
        img: placeholder,
      },
    ];
    return (
      <div className="container">
        <Header />
        <div className="product-container">
          {products.map((pro) => (
            <Product key={pro.id} {...pro} addToCart={this.addToCart} />
          ))}
        </div>

        <CartSection productsData={this.state.productsData} onRemove={this.removeProduct} />
      </div>
    );
  }
}
