// client/src/context/ClientProviders.jsx

"use client";

import { Provider } from "react-redux";
import { store } from "../store/store";
// ... existing code

export default function ClientProviders({ children }) {
  // ... existing mounting logic
  return <Provider store={store}>{children}</Provider>;
}
