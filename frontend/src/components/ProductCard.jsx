import React from "react";

const ProductCard = ({ food, onAddToCart, onPreview }) => {
  const src = food.image?.startsWith("http")
    ? food.image
    : food.image; // Use the path as-is for local images in /images/

  return (
    <div className="card product-card">
      <div className="card-image" onClick={() => onPreview(food)}>
        <img src={src} alt={food.name} className="food-img" />
        <div className="image-overlay">
          <button className="preview-button" onClick={(e) => {
            e.stopPropagation();
            onPreview(food);
          }}>View</button>
        </div>
        <div className="tag-group">
          {food.category && <span className="tag">{food.category}</span>}
          <span className="tag rating">⭐ {food.rating}</span>
        </div>
      </div>
      <div className="card-body">
        <h3>{food.name}</h3>
        <p>{food.description}</p>
        <div className="food-meta">
          <span className="price">₹{food.price}</span>
          <span className="delivery-time">{food.deliveryTime}</span>
        </div>
        <div className="offer-badge">{food.offer}</div>
        <button className="btn-primary" onClick={onAddToCart}>
          Add
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
