import mongoose from "mongoose";
export default mongoose.model("Order", new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  items: [{ product: String, name: String, price: Number, qty: Number }],
  shipping: { name: String, email: String, address: String, city: String, zip: String },
  total: Number,
}, { timestamps: true }));
