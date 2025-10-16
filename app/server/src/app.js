// FILE: /server/src/app.js
// ---------------------------------------------------------------------------------
import express from "express";
import cors from "cors";
import config from "./config/index.js";
import apiRoutes from "./routes/index.js";
import { errorMiddleware } from "./middleware/errorMiddleware.js";

const app = express();

// Core Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: config.clientUrl,
    credentials: true,
  })
);

// API Routes
app.use("/api/v1", apiRoutes);

// Health Check Endpoint
app.get("/", (req, res) => {
  res.status(200).json({ message: "Server is healthy!" });
});

// Error Handling Middleware
app.use(errorMiddleware);

export default app;
