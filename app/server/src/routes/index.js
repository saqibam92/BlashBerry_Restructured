// FILE: /server/src/routes/index.js
// ---------------------------------------------------------------------------------
import express from "express";
import authRoutes from "./authRoutes.js";
import productRoutes from "./productRoutes.js";
// Import other routes as they are created
// import orderRoutes from './orderRoutes.js';

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/products", productRoutes);
// router.use('/orders', orderRoutes);

export default router;
