import React, { useState } from "react";
import { createFood } from "../services/api";

const AddFoodForm = ({ onFoodAdded }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !price || !image) {
      setStatus("Name, price, and image are required!");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("image", image);

    try {
      const { data } = await createFood(formData);
      setStatus("Food item added successfully!");
      onFoodAdded(data);
      setName(""); setDescription(""); setPrice(""); setCategory(""); setImage(null);
    } catch (error) {
      console.log(error);
      setStatus("Failed to add food.");
    }
  };

  return (
    <form className="add-food-form" onSubmit={handleSubmit}>
      <h2>Add New Food</h2>
      <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input type="text" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <input type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
      <input type="text" placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
      <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} />
      <button type="submit">Add Food</button>
      {status && <p>{status}</p>}
    </form>
  );
};

export default AddFoodForm;
