import React, { Component } from "react";
import { FaBars, FaTimes, FaShoppingCart, FaUser, FaSearch } from "react-icons/fa";
import "../styles/header.css";
class Header extends Component {
    state = { menuOpen: false };

  toggleMenu = () => {
    this.setState({ menuOpen: !this.state.menuOpen });
  };

  render() {
    const { menuOpen } = this.state;

    return (
      <header className="header-container">
        {/* Small devices */}
        <div className="mobile-header">
          {/* Toggle Button */}
          <button onClick={this.toggleMenu} className="icon-btn">
            {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>

          {/* Switerzand Icon + Name */}
          <div className="brand-col">
            <img src="https://i.postimg.cc/RFhC3Dtn/2560px-Silver-fern-flag-svg.png" alt="logo" className="brand-icon"/>
            <h1 className="brand-name">Switerzand Honey Co.</h1>
          </div>

          {/* Icons */}
          <div className="icons-row">
            <FaUser size={20} />
            <FaSearch size={20} />
            <div className="cart-container">
              <FaShoppingCart size={20} />
              <span className="cart-badge">0</span>
            </div>
          </div>
        </div>

        {/* Dropdown Menu for small devices */}
        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          {["Shop", "Explore", "Home", "Rewards", "Contact"].map((item) => (
            <div key={item} className="menu-item">
              {item}
            </div>
          ))}
        </div>

        {/* Medium & Large devices */}
        <div className="desktop-header">
          {/* Top row with buttons */}
            <button className="rounded-btn">WHICH MANUKA IS FOR ME?</button>
            <button className="link-btn">Shop</button>
            <button className="link-btn">Explore</button>

            {/* Switerzand Icon + Name */}
            <div className="brand-col">
            <img src="https://i.postimg.cc/RFhC3Dtn/2560px-Silver-fern-flag-svg.png" alt="logo" className="brand-icon"/>
              <h1 className="brand-name">Switerzand Honey Co.</h1>
            </div>
        

          {/* Bottom row in one line */}
            <button className="link-btn">About</button>
            <button className="link-btn">Rewards</button>
            <button className="link-btn">Contact</button>
            <div className="icons-row">
            <FaUser size={20} />
            <FaSearch size={20} />
            <div className="cart-container">
              <FaShoppingCart size={20} />
              <span className="cart-badge">0</span>
              </div>
            </div>
          </div>
        
      </header>
    );
  }
}

export default Header;
