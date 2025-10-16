// FILE: /server/src/utils/jwt.js
// ---------------------------------------------------------------------------------
import jwt from "jsonwebtoken";
import config from "../config/index.js";

export const generateToken = (id) => {
  return jwt.sign({ id }, config.jwtSecret, {
    expiresIn: config.jwtExpire,
  });
};
