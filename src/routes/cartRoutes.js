import express from "express";
import Cart from "../models/Cart.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ADD TO CART
router.post("/", protect, async (req, res) => {
  const item = await Cart.create({
    userId: req.user.id,
    ...req.body,
  });

  res.status(201).json(item);
});

// UPDATE
router.put("/:id", protect, async (req, res) => {
  const item = await Cart.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(item);
});

// DELETE
router.delete("/:id", protect, async (req, res) => {
  await Cart.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;