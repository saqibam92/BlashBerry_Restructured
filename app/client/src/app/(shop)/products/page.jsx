// src/app/(shop)/products/page.jsx


import ProductList from "@/components/product/ProductList";
import apiClient from "@/lib/apiClient";

// React Server Component for displaying all products
async function getAllProducts() {
  try {
    const { data } = await apiClient.get("/api/v1/products");
    return data.data.products;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return [];
  }
}

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">All Products</h1>
      {products.length > 0 ? (
        <ProductList products={products} />
      ) : (
        <p className="text-center text-gray-500">
          No products found. Please check back later.
        </p>
      )}
    </div>
  );
}
