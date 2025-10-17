// client/src/store/store.js

import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: {
    // Reducers (logic for each state slice) will be added here
  },
  // Redux DevTools are enabled by default in development
});
