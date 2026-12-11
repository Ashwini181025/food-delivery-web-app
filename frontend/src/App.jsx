import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import RestaurantMenu from "./pages/RestaurantMenu";
import Cart from "./components/Cart";
import AddFoodForm from "./components/AddFoodForm";
import AddRestaurantForm from "./components/AddRestaurantForm";
import FoodDetailModal from "./components/FoodDetailModal";
import FloatingCartButton from "./components/FloatingCartButton";
import { fetchFoods } from "./services/api";

const restaurantTemplates = [
  {
    id: "rest1",
    name: "Urban Spice",
    cuisine: "Indian, North Indian",
    location: "Bangalore",
    rating: 4.8,
    deliveryTime: "25 mins",
    costForTwo: "₹350 for two",
    offer: "10% off above ₹399",
    tags: ["Biryani", "Samosa", "Pani Puri"],
    image: "/images/biryani.jpeg",
    menu: [
      {
        _id: "u1",
        name: "Hyderabadi Biryani",
        description: "Fragrant basmati rice cooked with tender spices and chicken.",
        category: "Biryani",
        price: 320,
        deliveryTime: "30 mins",
        rating: 4.7,
        offer: "10% off above ₹500",
        image: "/images/biryani.jpeg",
      },
      {
        _id: "u2",
        name: "Samosa",
        description: "Crispy fried pastry filled with spiced potatoes and peas.",
        category: "Snacks",
        price: 80,
        deliveryTime: "15 mins",
        rating: 4.6,
        offer: "Free delivery",
        image: "/images/samosa.jpeg",
      },
      {
        _id: "u3",
        name: "Pani Puri",
        description: "Crispy gol gappas filled with moong sprouts and flavored water.",
        category: "Street Food",
        price: 100,
        deliveryTime: "10 mins",
        rating: 4.5,
        offer: "Flat ₹20 off",
        image: "/images/pani-puri.jpeg",
      },
      {
        _id: "u4",
        name: "Veg Buffet",
        description: "Assorted vegetables with rice and roti served hot.",
        category: "Main Course",
        price: 200,
        deliveryTime: "20 mins",
        rating: 4.6,
        offer: "Buy 1 get 1 50% off",
        image: "/images/veg-buffet.jpeg",
      },
    ],
  },
  {
    id: "rest2",
    name: "The Crisp Kitchen",
    cuisine: "Fast Food, Continental",
    location: "Mumbai",
    rating: 4.6,
    deliveryTime: "28 mins",
    costForTwo: "₹320 for two",
    offer: "Free delivery on orders above ₹450",
    tags: ["Burger", "Salad", "Pasta"],
    image: "/images/veggie-burger.jpeg",
    menu: [
      {
        _id: "m1",
        name: "Veggie Burger",
        description: "Juicy vegetable patty with melted cheese and crispy lettuce.",
        category: "Burgers",
        price: 210,
        deliveryTime: "18 mins",
        rating: 4.5,
        offer: "Buy 1 get 1 on fries",
        image: "/images/veggie-burger.jpeg",
      },
      {
        _id: "m2",
        name: "Caesar Salad",
        description: "Fresh romaine lettuce with parmesan cheese and croutons.",
        category: "Salads",
        price: 180,
        deliveryTime: "10 mins",
        rating: 4.4,
        offer: "20% off orders above ₹400",
        image: "/images/caesar-salad.jpeg",
      },
      {
        _id: "m3",
        name: "Pasta Carbonara",
        description: "Creamy pasta with bacon, egg and parmesan cheese sauce.",
        category: "Pasta",
        price: 280,
        deliveryTime: "25 mins",
        rating: 4.7,
        offer: "Free drink on combo orders",
        image: "/images/pasta-carbonara.jpeg",
      },
      {
        _id: "m4",
        name: "Noodles",
        description: "Crispy Asian noodles with vegetables and soy sauce.",
        category: "Asian",
        price: 150,
        deliveryTime: "15 mins",
        rating: 4.6,
        offer: "Combo savings ₹30",
        image: "/images/noodles.jpeg",
      },
    ],
  },
  {
    id: "rest3",
    name: "Fusion Bistro",
    cuisine: "Asian, Italian, Beverages",
    location: "Delhi",
    rating: 4.7,
    deliveryTime: "22 mins",
    costForTwo: "₹400 for two",
    offer: "Flat ₹60 off on first order",
    tags: ["Sushi", "Pizza", "Drinks"],
    image: "/images/sushi-platter.jpeg",
    menu: [
      {
        _id: "f1",
        name: "Salmon Sushi Platter",
        description: "Assorted salmon nigiri and maki rolls with soy and wasabi.",
        category: "Sushi",
        price: 450,
        deliveryTime: "25 mins",
        rating: 4.8,
        offer: "15% off sushi platters",
        image: "/images/sushi-platter.jpeg",
      },
      {
        _id: "f2",
        name: "Margherita Pizza",
        description: "Classic pizza with tomato, mozzarella and fresh basil.",
        category: "Pizza",
        price: 280,
        deliveryTime: "20 mins",
        rating: 4.6,
        offer: "Free garlic bread",
        image: "/images/margherita.jpeg",
      },
      {
        _id: "f3",
        name: "Chocolate Cake",
        description: "Rich and moist chocolate cake with chocolate frosting.",
        category: "Desserts",
        price: 150,
        deliveryTime: "5 mins",
        rating: 4.8,
        offer: "50% off on desserts",
        image: "/images/chocolate-cake.jpeg",
      },
      {
        _id: "f4",
        name: "Mojito",
        description: "Refreshing mint and lime beverage with club soda.",
        category: "Beverages",
        price: 120,
        deliveryTime: "5 mins",
        rating: 4.7,
        offer: "Buy 2 get 1 free",
        image: "/images/mojito.jpeg",
      },
    ],
  },
];

const App = () => {
  const [currentPage, setCurrentPage] = useState("home");
  const [foods, setFoods] = useState([]);
  const [restaurants, setRestaurants] = useState(restaurantTemplates);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [cart, setCart] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [selectedFood, setSelectedFood] = useState(null);

  useEffect(() => {
    const getFoods = async () => {
      // Use only local items - exactly 12 items total
      const localFoods = restaurantTemplates.flatMap((restaurant) =>
        restaurant.menu.map((food) => ({
          ...food,
          restaurantId: restaurant.id,
          restaurantLocation: restaurant.location,
        }))
      );

      setFoods(localFoods);
      setRestaurants(restaurantTemplates);
    };

    getFoods();
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (food) => {
    setSelectedFood(null);
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item._id === food._id);
      if (existing) {
        return prevCart.map((item) =>
          item._id === food._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...food, quantity: 1 }];
    });
  };

  const handleRestaurantSelect = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setCurrentPage("restaurantMenu");
  };

  const handleFoodPreview = (food) => setSelectedFood(food);

  const updateCartItem = (foodId, quantity) => {
    setCart((prevCart) => {
      if (quantity <= 0) {
        return prevCart.filter((item) => item._id !== foodId);
      }
      return prevCart.map((item) =>
        item._id === foodId ? { ...item, quantity } : item
      );
    });
  };

  const clearCart = () => setCart([]);

  const handleFoodAdded = (newFood) => {
    const assignedRestaurantId = restaurants[0]?.id || restaurantTemplates[0].id;
    const foodWithRestaurant = {
      ...newFood,
      restaurantId: assignedRestaurantId,
      rating: 4.3,
      deliveryTime: "22 mins",
      offer: "New item launch",
    };

    setFoods((prevFoods) => [...prevFoods, foodWithRestaurant]);
    setRestaurants((prevRestaurants) =>
      prevRestaurants.map((restaurant) =>
        restaurant.id === assignedRestaurantId
          ? { ...restaurant, menu: [...restaurant.menu, foodWithRestaurant] }
          : restaurant
      )
    );
    setCurrentPage("home");
  };

  const filteredFoods = foods.filter((food) => {
    const matchesCategory =
      selectedCategory === "All" ||
      food.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesLocation =
      locationFilter === "All" ||
      food.restaurantLocation?.toLowerCase() === locationFilter.toLowerCase();
    const matchesSearch =
      food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      food.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      food.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      food.restaurantLocation?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesLocation && matchesSearch;
  });

  const popularRestaurants = restaurants.slice(0, 3);

  return (
    <div className="app-container">
      <Navbar setIsOpen={setIsSidebarOpen} />
      <Sidebar
        isOpen={isSidebarOpen}
        setCurrentPage={setCurrentPage}
        setIsOpen={setIsSidebarOpen}
        cartCount={totalItems}
      />

      <div className="page-content">
        {currentPage === "home" && (
          <Home
            foods={filteredFoods}
            allFoods={foods}
            restaurants={popularRestaurants}
            addToCart={addToCart}
            onFoodPreview={handleFoodPreview}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            locationFilter={locationFilter}
            setLocationFilter={setLocationFilter}
            onViewRestaurants={() => setCurrentPage("restaurants")}
            onRestaurantSelect={handleRestaurantSelect}
          />
        )}

        {currentPage === "restaurants" && (
          <Restaurants
            restaurants={restaurants}
            locationFilter={locationFilter}
            setLocationFilter={setLocationFilter}
            onSelectRestaurant={(restaurant) => {
              setSelectedRestaurant(restaurant);
              setCurrentPage("restaurantMenu");
            }}
          />
        )}

        {currentPage === "restaurantMenu" && selectedRestaurant && (
          <RestaurantMenu
            restaurant={selectedRestaurant}
            addToCart={addToCart}
            onShowFoodDetails={handleFoodPreview}
            onBack={() => setCurrentPage("restaurants")}
          />
        )}

        {currentPage === "cart" && (
          <Cart cart={cart} updateCartItem={updateCartItem} onOrderSuccess={clearCart} />
        )}

        {currentPage === "addFood" && <AddFoodForm onFoodAdded={handleFoodAdded} />}

        {currentPage === "addRestaurant" && (
          <AddRestaurantForm
            onAddRestaurant={(newRestaurant) => {
              setRestaurants((prev) => [...prev, newRestaurant]);
              setCurrentPage("restaurants");
            }}
          />
        )}
      </div>

      {currentPage !== "cart" && totalItems > 0 && (
        <FloatingCartButton
          cartCount={totalItems}
          onClick={() => setCurrentPage("cart")}
        />
      )}

      {selectedFood && (
        <FoodDetailModal
          food={selectedFood}
          onClose={() => setSelectedFood(null)}
          onAddToCart={(food) => {
            addToCart(food);
            setSelectedFood(null);
          }}
        />
      )}
    </div>
  );
};

export default App;
