import { Link } from "react-router-dom";
import type { Category } from "../api/client";

export function CategoryCard({ category }: { category: Category}) {
  return (
    <Link
      to={`/category/${category.id}`}
      className="group flex flex-col justify-between p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-300 hover:bg-slate-100 transition"
    >
      <div>
        <h3 className="text-xl font-bold text-slate-900">{category.name}</h3>
        {category.description && (
          <p className="text-sm text-slate-500 mt-1 line-clamp-2">
            {category.description}
          </p>
        )}
      </div>
      <span className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-slate-700 group-hover:gap-2 transition-all">
        Mahsulotlarni ko'rish
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            d="M9 18l6-6-6-6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}
