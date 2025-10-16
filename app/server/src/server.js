// FILE: /server/src/server.js

import http from "http";
import app from "./app.js";
import connectDB from "./config/db.js";
import config from "./config/index.js";

const server = http.createServer(app);

const startServer = async () => {
  await connectDB();

  server.listen(config.port, () => {
    console.log(
      `Server is running on http://localhost:${config.port} in ${config.nodeEnv} mode.`
    );
  });
};

startServer();
