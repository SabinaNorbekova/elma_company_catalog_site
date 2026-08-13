import { useEffect, useState } from "react";
import { Hero } from "../components/Hero";
import { categoriesApi, type Category,  } from "../api/client";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { CategoryCard } from "../components/CategoryCard";


export function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    categoriesApi
      .getAll()
      .then(setCategories)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <Hero />

      <main
        id="categories"
        className="flex-1 max-w-6xl mx-auto px-4 py-12 w-full"
      >
        <h2 className="text-2xl font-bold text-blue-900 mb-6">
          Katalog bo'limlari
        </h2>

        {loading ? (
          <p className="text-gray-400">Yuklanmoqda...</p>
        ) : categories.length === 0 ? (
          <p className="text-gray-600">Hozircha kategoriyalar mavjud emas</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        )}
      </main>

      <Footer/>
    </div>
  );
}
