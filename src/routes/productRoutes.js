import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// GET all
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// GET by ID
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Not found" });

  res.json(product);
});

export default router;