// FILE: /server/src/services/authService.js
// ---------------------------------------------------------------------------------
import User from "../models/User.js";
import ApiError from "../utils/apiError.js";
import { generateToken } from "../utils/jwt.js";

export const register = async (name, email, password) => {
  if (!name || !email || !password) {
    throw new ApiError("Please provide all required fields", 400);
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    throw new ApiError("User already exists", 400);
  }

  const user = await User.create({ name, email, password });
  const token = generateToken(user._id);

  return { user, token };
};

export const login = async (email, password) => {
  if (!email || !password) {
    throw new ApiError("Please provide email and password", 400);
  }

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.matchPassword(password))) {
    throw new ApiError("Invalid credentials", 401);
  }

  const token = generateToken(user._id);
  return { user, token };
};

export const getUserById = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    throw new ApiError("User not found", 404);
  }
  return user;
};
