import React from "react";

const Navbar = ({ setIsOpen }) => {
  return (
    <nav style={styles.nav}>
      <h1 style={styles.logo}>FoodieApp</h1>
      <button style={styles.menuButton} onClick={() => setIsOpen(prev => !prev)}>
        ☰
      </button>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#ff6b01",
    color: "white",
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  menuButton: {
    fontSize: "1.5rem",
    background: "transparent",
    border: "none",
    color: "white",
    cursor: "pointer",
  },
};

export default Navbar;
