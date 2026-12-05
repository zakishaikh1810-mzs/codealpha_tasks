import { Router } from "express";
import auth from "../middleware/auth.js";
import Order from "../models/Order.js";
const router = Router();

router.post("/", auth, async (req, res) => {
  const { items, shipping } = req.body;
  if (!items?.length) return res.status(400).json({ message: "Cart is empty" });
  const total = items.reduce((n, i) => n + i.price * i.qty, 0);
  const order = await Order.create({
    user: req.userId, shipping, total,
    items: items.map((i) => ({ product: i._id || i.id, name: i.name, price: i.price, qty: i.qty })),
  });
  res.status(201).json(order);
});

router.get("/my", auth, async (req, res) => res.json(await Order.find({ user: req.userId }).sort("-createdAt")));

export default router;
