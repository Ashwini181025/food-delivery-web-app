import React from "react";
import RestaurantCard from "../components/RestaurantCard";

const Restaurants = ({ restaurants, onSelectRestaurant, locationFilter, setLocationFilter }) => {
  const locations = [
    "All",
    ...new Set(restaurants.map((restaurant) => restaurant.location).filter(Boolean)),
  ];

  return (
    <div className="restaurants-page">
      <div className="section-header">
        <div>
          <h2>Restaurants Near You</h2>
          <p>Choose from a variety of cuisines, offers and delivery speeds.</p>
        </div>
      </div>
      <div className="category-chips">
        {locations.map((location) => (
          <button
            key={location}
            className={`chip ${location === locationFilter ? "active" : ""}`}
            onClick={() => setLocationFilter(location)}
          >
            {location}
          </button>
        ))}
      </div>
      <div className="food-grid">
        {restaurants
          .filter(
            (restaurant) =>
              locationFilter === "All" ||
              restaurant.location?.toLowerCase() === locationFilter.toLowerCase()
          )
          .map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onSelect={() => onSelectRestaurant(restaurant)}
            />
          ))}
      </div>
    </div>
  );
};

export default Restaurants;
