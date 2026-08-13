import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "../components/Header";
import { ProductCard } from "../components/ProductCard";
import { Pagination } from "../components/Pagination";
import { categoriesApi, productsApi } from "../api/client";
import type { Category, Product } from "../api/client";
import { Footer } from "../components/Footer";

const PAGE_SIZE = 12;

export function CategoryProducts() {
  const { id } = useParams<{ id: string }>();
  const categoryId = Number(id);

  const [category, setCategory] = useState<Category | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [page, setPage] = useState(1);

  const [prevCategoryId, setPrevCategoryId] = useState(categoryId);
  if (categoryId !== prevCategoryId) {
    setPrevCategoryId(categoryId);
    setPage(1);
    setSearch("");
    setOnlyInStock(false);
  }

  // ⬇️ O'ZGARDI: React'ning rasmiy "fetching data" patterni ishlatildi
  // (https://react.dev/reference/react/useEffect#fetching-data-with-effects).
  // `ignore` flagi — eskirgan (stale) so'rov natijasi qaytib kelsa, uni e'tiborsiz
  // qoldirish uchun. Cleanup funksiyasi (`return () => { ignore = true; }`)
  // komponent unmount bo'lganda yoki categoryId tez-tez o'zgarganda
  // setState chaqirilishining oldini oladi — aynan shu narsa ogohlantirishni yo'qotadi.
  useEffect(() => {
    let ignore = false;
    setLoading(true);

    Promise.all([categoriesApi.getAll(), productsApi.getAll()]).then(
      ([categories, products]) => {
        if (ignore) return; // ⬅️ YANGI: eskirgan javobni tashlab yuboramiz
        setCategory(categories.find((c) => c.id === categoryId) || null);
        setAllProducts(products.filter((p) => p.categoryId === categoryId));
        setLoading(false);
      }
    );

    return () => {
      ignore = true; // ⬅️ YANGI: cleanup — komponent qayta render/unmount bo'lganda ishga tushadi
    };
  }, [categoryId]);

  const filtered = allProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesStock = !onlyInStock || p.inStock;
    return matchesSearch && matchesStock;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto px-4 py-8 w-full">
        <Link to="/" className="text-sm text-gray-400 hover:text-gray-700">
          ← Bosh sahifa
        </Link>

        <h1 className="text-2xl font-bold text-gray-900 mt-2 mb-6">
          {category ? category.name : "Kategoriya"}
        </h1>

        <div className="flex flex-wrap gap-4 items-center mb-6">
          <input
            type="text"
            placeholder="Mahsulot qidirish..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="flex-1 min-w-[200px] border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => {
                setOnlyInStock(e.target.checked);
                setPage(1);
              }}
            />
            Faqat mavjud mahsulotlar
          </label>
        </div>

        {loading ? (
          <p className="text-gray-400">Yuklanmoqda...</p>
        ) : filtered.length === 0 ? (
          <p className="text-gray-400">Mahsulot topilmadi</p>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {pageItems.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
