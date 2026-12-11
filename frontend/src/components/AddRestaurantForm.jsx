import React, { useState } from "react";

const AddRestaurantForm = ({ onAddRestaurant }) => {
  const [name, setName] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [location, setLocation] = useState("");
  const [offer, setOffer] = useState("");
  const [image, setImage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !cuisine || !location || !image) {
      setStatus("Please fill all required fields.");
      return;
    }

    onAddRestaurant({
      id: `rest${Date.now()}`,
      name,
      cuisine,
      location,
      rating: 4.5,
      deliveryTime: "30 mins",
      costForTwo: "₹350 for two",
      offer: offer || "New restaurant offer",
      tags: cuisine.split(",").map((tag) => tag.trim()).slice(0, 3),
      image,
      menu: [],
    });

    setName("");
    setCuisine("");
    setLocation("");
    setOffer("");
    setImage("");
    setStatus("Restaurant added successfully!");
  };

  return (
    <form className="restaurant-form" onSubmit={handleSubmit}>
      <h2>Add New Restaurant</h2>
      <div className="form-grid">
        <input
          type="text"
          placeholder="Restaurant name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Cuisine (comma-separated)"
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <input
          type="text"
          placeholder="Offer text"
          value={offer}
          onChange={(e) => setOffer(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
      </div>
      <button className="btn-primary" type="submit">
        Add Restaurant
      </button>
      {status && <p className="status-message">{status}</p>}
    </form>
  );
};

export default AddRestaurantForm;
