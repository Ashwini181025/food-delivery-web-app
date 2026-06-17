import React from "react";

const Sidebar = ({ isOpen, setCurrentPage, setIsOpen, cartCount }) => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: isOpen ? 0 : "-250px",
        height: "100%",
        width: "250px",
        backgroundColor: "#ff6b01",
        color: "white",
        transition: "0.3s",
        padding: "20px",
        zIndex: 1000,
      }}
    >
      <h2>FoodieApp</h2>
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
    </div>
  );
};

const styles = {
  link: {
    display: "block",
    width: "100%",
    margin: "10px 0",
    padding: "10px",
    background: "transparent",
    border: "none",
    color: "white",
    fontSize: "1rem",
    cursor: "pointer",
    textAlign: "left",
  },
};

export default Sidebar;
