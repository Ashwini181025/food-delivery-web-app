import React from "react";

const Sidebar = ({ isOpen, setCurrentPage, setIsOpen, cartCount }) => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: isOpen ? 0 : "-260px",
        height: "100%",
        width: "260px",
        backgroundColor: "#ff6b01",
        color: "white",
        transition: "0.3s",
        padding: "24px",
        zIndex: 1000,
      }}
    >
      <h2 style={{ marginTop: 0 }}>FoodieApp</h2>
      <p style={{ color: "rgba(255,255,255,0.9)", marginBottom: 24 }}>
        Explore restaurants, menus and fast delivery.
      </p>
      <button
        style={styles.link}
        onClick={() => {
          setCurrentPage("home");
          setIsOpen(false);
        }}
      >
        Home
      </button>
      <button
        style={styles.link}
        onClick={() => {
          setCurrentPage("restaurants");
          setIsOpen(false);
        }}
      >
        Restaurants
      </button>
      <button
        style={styles.link}
        onClick={() => {
          setCurrentPage("cart");
          setIsOpen(false);
        }}
      >
        Cart ({cartCount})
      </button>
      <button
        style={styles.link}
        onClick={() => {
          setCurrentPage("addFood");
          setIsOpen(false);
        }}
      >
        Add Food
      </button>
      <button
        style={styles.link}
        onClick={() => {
          setCurrentPage("addRestaurant");
          setIsOpen(false);
        }}
      >
        Add Restaurant
      </button>
    </div>
  );
};

const styles = {
  link: {
    display: "block",
    width: "100%",
    margin: "10px 0",
    padding: "12px 14px",
    background: "transparent",
    border: "none",
    color: "white",
    fontSize: "1rem",
    cursor: "pointer",
    textAlign: "left",
    borderRadius: "12px",
    transition: "background 0.2s",
  },
};

export default Sidebar;
