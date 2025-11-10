import express from "express";
import CartItem from "../models/Cart.js";

const router = express.Router();


router.post("/", async (req, res) => {
  const { productId, qty } = req.body;

  const existing = await CartItem.findOne({ product: productId });
  if (existing) {
    existing.qty += qty;
    await existing.save();
    return res.json(existing);
  }

  const item = await CartItem.create({ product: productId, qty });
  res.json(item);
});


router.delete("/:id", async (req, res) => {
  await CartItem.findByIdAndDelete(req.params.id);
  res.json({ message: "Item removed" });
});


router.get("/", async (req, res) => {
  const cartItems = await CartItem.find().populate("product");
  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );
  res.json({ items: cartItems, total });
});


router.post("/checkout", async (req, res) => {
  const { name,email,total } = req.body;
  

  const receipt = {
    total,
    name,
    email,
    timestamp: new Date(),
  };

  await CartItem.deleteMany(); 
  res.json({ message: "Checkout successful", receipt });
});

export default router;
