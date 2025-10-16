// FILE: /server/src/config/index.js
// ---------------------------------------------------------------------------------
import dotenv from 'dotenv';
dotenv.config();

const config = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpire: process.env.JWT_EXPIRE,
  nodeEnv: process.env.NODE_ENV,
  clientUrl: process.env.CLIENT_URL,
};

export default config;