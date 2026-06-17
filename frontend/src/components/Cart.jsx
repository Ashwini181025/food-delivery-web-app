import React, { useState } from "react";
import { createOrder } from "../services/api";

const Cart = ({ cart }) => {
  const [status, setStatus] = useState("");

  const handleOrder = async () => {
    if (cart.length === 0) {
      setStatus("Cart is empty!");
      return;
    }

    const orderItems = cart.map(item => ({ food: item._id, quantity: 1 }));
    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

    try {
      await createOrder({ items: orderItems, totalPrice });
      setStatus("Order placed successfully!");
    } catch (error) {
      console.log(error);
      setStatus("Failed to place order.");
    }
  };

  return (
    <div className="cart">
      <h2>Cart</h2>
      {cart.length === 0 ? <p>No items in cart</p> :
        <ul>
          {cart.map((item, idx) => (
            <li key={idx}>{item.name} - ₹{item.price}</li>
          ))}
        </ul>
      }
      <p>Total: ₹{cart.reduce((sum, item) => sum + item.price, 0)}</p>
      <button onClick={handleOrder}>Place Order</button>
      {status && <p>{status}</p>}
    </div>
  );
};

export default Cart;
