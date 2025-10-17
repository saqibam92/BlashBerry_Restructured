// src/app/(shop)/products/[id]/page.jsx

import apiClient from "@/lib/apiClient";
import Image from "next/image";
import AddToCartButton from "@/components/product/AddToCartButton";

async function getProduct(id) {
  try {
    const { data } = await apiClient.get(`/api/v1/products/${id}`);
    return data.data.product;
  } catch (error) {
    // In a real app, you'd have a proper not-found mechanism
    console.error("Failed to fetch product:", error);
    return null;
  }
}

export default async function ProductDetailPage({ params }) {
  const product = await getProduct(params.id);

  if (!product) {
    return <div className="text-center text-red-500">Product not found.</div>;
  }

  const ratingPercentage = (product.rating / 5) * 100;

  return (
    <div className="grid md:grid-cols-2 gap-12">
      <div>
        <Image
          src={product.image}
          alt={product.name}
          width={500}
          height={500}
          className="w-full h-auto object-cover rounded-lg shadow-lg"
        />
      </div>
      <div>
        <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
        <p className="text-lg text-gray-500 mb-4">{product.brand}</p>

        <div className="flex items-center mb-4">
          <div className="flex items-center">
            <div className="w-24 bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-yellow-400 h-2.5 rounded-full"
                style={{ width: `${ratingPercentage}%` }}
              ></div>
            </div>
            <span className="ml-2 text-gray-600 text-sm">
              ({product.numReviews} reviews)
            </span>
          </div>
        </div>

        <p className="text-gray-700 mb-6">{product.description}</p>

        <div className="bg-gray-100 p-6 rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600 text-lg">Price</span>
            <span className="text-3xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600 text-lg">Status</span>
            <span
              className={`font-semibold ${
                product.countInStock > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {product.countInStock > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}

