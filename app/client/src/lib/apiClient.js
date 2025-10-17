// src/lib/apiClient.js

import axios from "axios";

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  withCredentials: true, // Important for sending cookies
});

export default apiClient;