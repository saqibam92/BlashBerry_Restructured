// src/app/layOut.js

import { Inter } from "next/font/google";
import "./globals.css";
import ClientProviders from "../context/ClientProviders";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "BlashBerry | Refactored",
  description: "A modern e-commerce platform built with Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ClientProviders>
          <div className="flex flex-col min-h-screen">{children}</div>
        </ClientProviders>
      </body>
    </html>
  );
}
