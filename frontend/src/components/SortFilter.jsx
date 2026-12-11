import React from "react";

const SortFilter = ({ sortBy, setSortBy, priceRange, setPriceRange, cuisineFilter, setCuisineFilter, cuisines }) => {
  return (
    <div className="sort-filter-container">
      <div className="filter-group">
        <label>Sort By:</label>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="filter-select">
          <option value="popularity">Popularity</option>
          <option value="rating">Rating (High to Low)</option>
          <option value="price-low">Price (Low to High)</option>
          <option value="price-high">Price (High to Low)</option>
          <option value="delivery-time">Delivery Time</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Price Range:</label>
        <input
          type="range"
          min="0"
          max="1000"
          value={priceRange}
          onChange={(e) => setPriceRange(parseInt(e.target.value))}
          className="filter-range"
        />
        <span className="price-label">Up to ₹{priceRange}</span>
      </div>

      <div className="filter-group">
        <label>Cuisine:</label>
        <select value={cuisineFilter} onChange={(e) => setCuisineFilter(e.target.value)} className="filter-select">
          <option value="">All Cuisines</option>
          {cuisines.map((cuisine) => (
            <option key={cuisine} value={cuisine}>
              {cuisine}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SortFilter;
