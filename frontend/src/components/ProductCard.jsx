import React from "react";

const ProductCard = ({ food, onAddToCart }) => {
  return (
    <div className="card">
      <img src={`http://localhost:5000${food.image}`} alt={food.name} className="food-img"/>
      <h3>{food.name}</h3>
      <p>{food.description}</p>
      <p>₹{food.price}</p>
      <button onClick={() => onAddToCart(food)}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
