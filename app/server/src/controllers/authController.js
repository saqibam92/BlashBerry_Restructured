// FILE: /server/src/controllers/authController.js
// ---------------------------------------------------------------------------------
import * as authService from "../services/authService.js";
import asyncHandler from "../utils/asyncHandler.js";

export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const { user, token } = await authService.register(name, email, password);
  res.status(201).json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      token,
    },
  });
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { user, token } = await authService.login(email, password);
  res.status(200).json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      token,
    },
  });
});

export const getMe = asyncHandler(async (req, res) => {
  // req.user is attached by the 'protect' middleware
  const user = await authService.getUserById(req.user.id);
  res.status(200).json({
    success: true,
    data: user,
  });
});
