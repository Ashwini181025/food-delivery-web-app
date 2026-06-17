import React from "react";
import ProductCard from "../components/ProductCard";

const Home = ({ foods, addToCart }) => {
  return (
    <div>
      <h1>Menu</h1>
      <div className="food-grid">
        {foods.map(food => (
          <ProductCard key={food._id} food={food} onAddToCart={addToCart} />
        ))}
      </div>
    </div>
  );
};

export default Home;
