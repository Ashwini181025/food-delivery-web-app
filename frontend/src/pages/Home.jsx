import React from "react";
import ProductCard from "../components/ProductCard";
import RestaurantCard from "../components/RestaurantCard";

const Home = ({
  foods,
  allFoods,
  restaurants,
  addToCart,
  onFoodPreview,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  locationFilter,
  setLocationFilter,
  onViewRestaurants,
  onRestaurantSelect,
}) => {
  const categories = [
    "All",
    ...new Set(allFoods.map((food) => food.category).filter(Boolean)),
  ];

  const featuredFoods = foods.slice(0, 4);
  const locations = [
    "All",
    ...new Set(restaurants.map((restaurant) => restaurant.location).filter(Boolean)),
  ];

  return (
    <div className="home-page">
      <section className="hero-banner">
        <div className="hero-copy">
          <p className="eyebrow">Delivering happiness to your doorstep</p>
          <h1>Find restaurants and meals near you</h1>
          <p>Explore top-rated food, cashback offers, and lightning-fast deliveries.</p>
          <button className="btn-primary" onClick={onViewRestaurants}>
            Browse Restaurants
          </button>
        </div>
        <div className="search-card">
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Search for dishes, restaurants or cuisines"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  // Search is already triggered by onChange, Enter just confirms
                }
              }}
            />
            {searchQuery && (
              <button
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                title="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="section restaurant-explore">
        <div className="section-header">
          <h2>Popular Restaurants</h2>
          <p>Discover top-rated kitchens around you</p>
        </div>
        <div className="food-grid">
          {restaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onSelect={() => onRestaurantSelect(restaurant)}
            />
          ))}
        </div>
      </section>

      <div className="category-chips">
        {categories.map((category) => (
          <button
            key={category}
            className={`chip ${category === selectedCategory ? "active" : ""}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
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

      <section className="section featured-section">
        <div className="section-header">
          <h2>Top Picks for You</h2>
          <p>Popular choices from nearby kitchens</p>
        </div>
        <div className="food-grid">
          {featuredFoods.map((food) => (
            <ProductCard
              key={food._id}
              food={food}
              onAddToCart={() => addToCart(food)}
              onPreview={() => onFoodPreview(food)}
            />
          ))}
        </div>
      </section>

      {searchQuery && (
        <section className="section search-results-section">
          <div className="section-header">
            <h2>Search Results for "{searchQuery}"</h2>
            <p>{foods.length} {foods.length === 1 ? 'dish' : 'dishes'} found</p>
          </div>
          <div className="food-grid">
            {foods.length === 0 ? (
              <div className="empty-state">No dishes match your search. Try a different keyword.</div>
            ) : (
              foods.map((food) => (
                <ProductCard
                  key={food._id}
                  food={food}
                  onAddToCart={() => addToCart(food)}
                  onPreview={() => onFoodPreview(food)}
                />
              ))
            )}
          </div>
        </section>
      )}

      {!searchQuery && (
        <section className="section menu-section">
          <div className="section-header">
            <h2>Trending on FoodieApp</h2>
            <p>Fresh dishes, exclusive offers and more</p>
          </div>
          <div className="food-grid">
            {foods.length === 0 ? (
              <div className="empty-state">No dishes match your filters.</div>
            ) : (
              foods.map((food) => (
                <ProductCard
                  key={food._id}
                  food={food}
                  onAddToCart={() => addToCart(food)}
                  onPreview={() => onFoodPreview(food)}
                />
              ))
            )}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
