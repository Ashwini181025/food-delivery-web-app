import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Cart from "./components/Cart";
import AddFoodForm from "./components/AddFoodForm";
import FloatingCartButton from "./components/FloatingCartButton";
import { fetchFoods } from "./services/api";

const App = () => {
  const [currentPage, setCurrentPage] = useState("home");
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const getFoods = async () => {
      const { data } = await fetchFoods();
      setFoods(data);
    };
    getFoods();
  }, []);

  const addToCart = (food) => setCart([...cart, food]);
  const handleFoodAdded = (newFood) => setFoods([...foods, newFood]);

  return (
    <div>
      <Navbar setIsOpen={setIsSidebarOpen} />
      <Sidebar
        isOpen={isSidebarOpen}
        setCurrentPage={setCurrentPage}
        setIsOpen={setIsSidebarOpen}
        cartCount={cart.length}
      />

      <div style={{ padding: "20px" }}>
        {currentPage === "home" && <Home foods={foods} addToCart={addToCart} />}
        {currentPage === "cart" && <Cart cart={cart} />}
        {currentPage === "addFood" && <AddFoodForm onFoodAdded={handleFoodAdded} />}
      </div>

      {currentPage !== "cart" && cart.length > 0 && (
        <FloatingCartButton cartCount={cart.length} onClick={() => setCurrentPage("cart")} />
      )}
    </div>
  );
};

export default App;
