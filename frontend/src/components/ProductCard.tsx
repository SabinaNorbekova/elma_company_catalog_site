import { Link } from "react-router-dom";
import type { Product } from "../api/client";

function formatPrice(price: number) {
  return new Intl.NumberFormat("uz-UZ").format(price) + " so'm";
}

export function ProductCard({ product }: { product: Product}) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group block bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-sm">
            Rasm yo'q
          </div>
        )}

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-gray-900 text-sm font-semibold px-4 py-2 rounded-full">
            Batafsil
          </span>
        </div>

        {!product.inStock && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            Tugagan
          </span>
        )}
      </div>

      <div className="p-3">
        <p className="text-xs uppercase tracking-wide text-gray-400">
          {product.category?.name}
        </p>
        <h3 className="font-semibold text-gray-900 mt-0.5 line-clamp-2">
          {product.name}
        </h3>
        <p className="mt-1 font-bold text-gray-900">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}
