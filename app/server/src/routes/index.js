// FILE: /server/src/routes/index.js
import express from "express";
import productRoutes from "./productRoutes.js";
import authRoutes from "./authRoutes.js";
import orderRoutes from "./orderRoutes.js";
import userRoutes from "./userRoutes.js";

const router = express.Router();

// Health check for the API router
router.get("/", (req, res) => {
  res.json({ message: "API v1 is alive!" });
});

// Hooking up resource-specific routers
router.use("/auth", authRoutes);
router.use("/products", productRoutes);
router.use("/orders", orderRoutes);
router.use("/users", userRoutes);

export default router;

