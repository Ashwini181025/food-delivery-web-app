import React from "react";

const RestaurantCard = ({ restaurant, onSelect }) => {
  return (
    <div className="card restaurant-card">
      <div className="restaurant-image">
        <img src={restaurant.image} alt={restaurant.name} />
      </div>
      <div className="restaurant-details">
        <div className="restaurant-title">
          <div>
            <h3>{restaurant.name}</h3>
            <p>{restaurant.cuisine}</p>
          </div>
          <div className="restaurant-score">
            <span>⭐ {restaurant.rating}</span>
            <span>{restaurant.deliveryTime}</span>
          </div>
        </div>
        <p className="restaurant-cost">{restaurant.costForTwo}</p>
        <p className="restaurant-offer">{restaurant.offer}</p>
        <div className="restaurant-tags">
          {restaurant.tags.map((tag) => (
            <span key={tag} className="tag small">
              {tag}
            </span>
          ))}
        </div>
        <button className="btn-primary btn-full" onClick={onSelect}>
          View Menu
        </button>
      </div>
    </div>
  );
};

export default RestaurantCard;
