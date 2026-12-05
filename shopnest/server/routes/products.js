import { Router } from "express";
import Product from "../models/Product.js";
const router = Router();

// GET /api/products?category=Fashion&search=watch
router.get("/", async (req, res) => {
  const { category, search } = req.query;
  const q = {};
  if (category && category !== "All") q.category = category;
  if (search) q.name = new RegExp(search, "i");
  res.json(await Product.find(q));
});

router.get("/:id", async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    p ? res.json(p) : res.status(404).json({ message: "Product not found" });
  } catch { res.status(404).json({ message: "Product not found" }); }
});

export default router;
