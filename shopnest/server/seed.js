import "dotenv/config";
import mongoose from "mongoose";
import Product from "./models/Product.js";
import products from "../src/data/products.js";

await mongoose.connect(process.env.MONGO_URI);
await Product.deleteMany();
await Product.insertMany(products.map(({ id, ...p }) => p));
console.log("Seeded " + products.length + " products");
process.exit();
