import mongoose from "mongoose";
export default mongoose.model("Product", new mongoose.Schema({
  name: String, category: String, price: Number, rating: Number, image: String, description: String,
}));
