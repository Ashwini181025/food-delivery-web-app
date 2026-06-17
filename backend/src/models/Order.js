const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  items: [{ food: { type: mongoose.Schema.Types.ObjectId, ref: "Food" }, quantity: Number }],
  totalPrice: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", orderSchema);
