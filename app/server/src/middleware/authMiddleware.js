// FILE: /server/src/middleware/authMiddleware.js
// ---------------------------------------------------------------------------------
import jwt from "jsonwebtoken";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/apiError.js";
import User from "../models/User.js";
import config from "../config/index.js";

export const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, config.jwtSecret);
      req.user = await User.findById(decoded.id).select("-password");
      next();
    } catch (error) {
      console.error(error);
      throw new ApiError("Not authorized, token failed", 401);
    }
  }

  if (!token) {
    throw new ApiError("Not authorized, no token", 401);
  }
});
