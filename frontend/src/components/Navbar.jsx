import React from "react";

const Navbar = ({ setIsOpen }) => {
  return (
    <header className="top-nav">
      <div className="brand-section">
        <button className="menu-toggle" onClick={() => setIsOpen((prev) => !prev)}>
          ☰
        </button>
        <div>
          <h1>FoodieApp</h1>
          <p>Order from your favourite restaurants</p>
        </div>
      </div>
      <div className="location-chip">
        <span>📍</span>
        <span>Bangalore</span>
      </div>
    </header>
  );
};

export default Navbar;
