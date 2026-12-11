import React from "react";
import ProductCard from "../components/ProductCard";

const RestaurantMenu = ({ restaurant, addToCart, onShowFoodDetails, onBack }) => {
  return (
    <div className="restaurant-menu-page">
      <div className="section-header">
        <div>
          <button className="back-button" onClick={onBack}>
            ← Back to restaurants
          </button>
          <h2>{restaurant.name}</h2>
          <p>{restaurant.cuisine}</p>
        </div>
        <div className="restaurant-menu-meta">
          <span>⭐ {restaurant.rating}</span>
          <span>{restaurant.deliveryTime}</span>
          <span>{restaurant.costForTwo}</span>
        </div>
      </div>

      <div className="restaurant-menu-grid">
        {restaurant.menu && restaurant.menu.length > 0 ? (
          restaurant.menu.map((food) => (
            <ProductCard
              key={food._id}
              food={food}
              onAddToCart={() => addToCart(food)}
              onPreview={() => onShowFoodDetails(food)}
            />
          ))
        ) : (
          <div className="empty-state">
            No items are currently available for this restaurant.
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantMenu;
