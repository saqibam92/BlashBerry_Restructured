// src/components/product/AddToCartButton.jsx

"use client";

import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/store/features/cart/cartSlice";
import { ShoppingCart } from "lucide-react";

export default function AddToCartButton({ product }) {
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.cart);

  const handleAddToCart = () => {
    const existItem = cartItems.find((x) => x._id === product._id);
    const qty = existItem ? existItem.qty + 1 : 1;

    if (product.countInStock < qty) {
      alert("Sorry, product is out of stock");
      return;
    }

    dispatch(addToCart({ ...product, qty }));
    alert(`${product.name} added to cart!`);
  };

  const isOutOfStock = product.countInStock <= 0;

  return (
    <button
      onClick={handleAddToCart}
      disabled={isOutOfStock}
      className={`w-full flex items-center justify-center mt-4 text-white font-bold py-3 rounded-lg transition-colors ${
        isOutOfStock
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      <ShoppingCart className="mr-2" size={20} />
      {isOutOfStock ? "Out of Stock" : "Add to Cart"}
    </button>
  );
}

