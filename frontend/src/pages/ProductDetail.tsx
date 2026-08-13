import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "../components/Header";
import { productsApi, type Product,  } from "../api/client";
import { Footer } from "../components/Footer";

function formatPrice(price: number) {
  return new Intl.NumberFormat("uz-UZ").format(price) + " so'm";
}

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product| null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productsApi
      .getOne(Number(id))
      .then(setProduct)
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 py-8 w-full">
        {loading ? (
          <p className="text-gray-400">Yuklanmoqda...</p>
        ) : !product ? (
          <p className="text-gray-400">Mahsulot topilmadi</p>
        ) : (
          <>
            <Link
              to={`/category/${product.categoryId}`}
              className="text-sm text-gray-400 hover:text-gray-700"
            >
              ← {product.category?.name}
            </Link>

            <div className="grid sm:grid-cols-2 gap-8 mt-4">
              <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    Rasm yo'q
                  </div>
                )}
              </div>

              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {product.name}
                </h1>
                <p className="text-2xl font-bold text-gray-900 mt-3">
                  {formatPrice(product.price)}
                </p>
                <span
                  className={`inline-block mt-2 text-xs px-2 py-1 rounded-full ${
                    product.inStock
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {product.inStock ? "Mavjud" : "Tugagan"}
                </span>

                {product.description && (
                  <p className="text-gray-600 mt-4">{product.description}</p>
                )}

                {product.attributes &&
                  Object.keys(product.attributes).length > 0 && (
                    <div className="mt-6 border-t border-gray-100 pt-4 space-y-2">
                      {Object.entries(product.attributes).map(
                        ([key, value]) => (
                          <div
                            key={key}
                            className="flex justify-between text-sm"
                          >
                            <span className="text-gray-400">{key}</span>
                            <span className="text-gray-900 font-medium">
                              {String(value)}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  )}
              </div>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
