// src/app/(shop)/page.js

import ProductList from "@/components/product/ProductList";
import apiClient from "@/lib/apiClient";
import Link from "next/link";

// This is a React Server Component
// It fetches data on the server and renders static HTML

async function getLatestProducts() {
  try {
    const { data } = await apiClient.get(
      "/api/v1/products?limit=8&sort=-createdAt"
    );
    return data.data.products;
  } catch (error) {
    console.error("Failed to fetch latest products:", error);
    return [];
  }
}

export default async function HomePage() {
  const latestProducts = await getLatestProducts();

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Welcome to BlashBerry
        </h1>
        <p className="text-lg text-gray-600">
          Your one-stop shop for the latest and greatest
        </p>
      </div>

      <h2 className="text-2xl font-semibold text-gray-700 mb-6">
        Latest Arrivals
      </h2>

      {latestProducts.length > 0 ? (
        <ProductList products={latestProducts} />
      ) : (
        <p className="text-center text-gray-500">
          Could not load products. Please try again later.
        </p>
      )}

      <div className="text-center mt-12">
        <Link
          href="/products"
          className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Shop All Products
        </Link>
      </div>
    </div>
  );
}
