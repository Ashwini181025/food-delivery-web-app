import React from "react";

const FoodDetailModal = ({ food, onClose, onAddToCart }) => {
  if (!food) return null;

  const src = food.image?.startsWith("http")
    ? food.image
    : food.image; // Use the path as-is for local images in /images/

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>
        <div className="modal-image">
          <img src={src} alt={food.name} />
        </div>
        <div className="modal-content">
          <div className="modal-header">
            <div>
              <h2>{food.name}</h2>
              <p>{food.category || "Chef's special"}</p>
            </div>
            <div className="modal-rate">⭐ {food.rating || 4.5}</div>
          </div>
          <p className="modal-description">{food.description}</p>
          <div className="modal-meta">
            <span>{food.deliveryTime || "20 mins"}</span>
            <span>{food.offer || "No offers"}</span>
          </div>
          <div className="modal-actions">
            <span className="modal-price">₹{food.price}</span>
            <button className="btn-primary" onClick={() => onAddToCart(food)}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetailModal;
