// src/components/product/ProductCard.jsx

import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white">
      <Link href={`/products/${product._id}`}>
        <div className="relative w-full h-60">
          <Image
            src={product.image}
            alt={product.name}
            layout="fill"
            objectFit="cover"
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold truncate" title={product.name}>
            {product.name}
          </h3>
          <p className="text-sm text-gray-500">{product.brand}</p>
          <div className="flex items-center justify-between mt-4">
            <p className="text-xl font-bold text-gray-800">
              ${product.price.toFixed(2)}
            </p>
            <div className="text-yellow-500 text-sm">
              &#9733; {product.rating.toFixed(1)}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
