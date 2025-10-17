// FILE: /server/src/middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import catchAsync from "../utils/catchAsync.js";
import User from "../models/userModel.js";
import AppError from "../utils/appError.js";

// Protect routes
export const protect = catchAsync(async (req, res, next) => {
  let token;

  token = req.cookies.jwt;

  if (!token) {
    return next(new AppError("Not authorized, no token", 401));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.userId).select("-password");
    if (!req.user) {
      return next(
        new AppError(
          "The user belonging to this token does no longer exist.",
          401
        )
      );
    }
    next();
  } catch (error) {
    console.error(error);
    return next(new AppError("Not authorized, token failed", 401));
  }
});

// Grant access to specific roles (admin)
export const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    return next(new AppError("Not authorized as an admin", 403));
  }
};
