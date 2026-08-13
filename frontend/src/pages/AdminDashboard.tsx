import { useEffect, useState, type FormEvent,  } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { categoriesApi, productsApi } from "../api/client";
import type { Category, Product } from "../api/client";

function formatPrice(price: number) {
  return new Intl.NumberFormat("uz-UZ").format(price) + " so'm";
}

type Tab = "products" | "categories";

export function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("products");

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const [editingProduct, setEditingProduct] = useState<Product | "new" | null>(
    null
  );
  const [editingCategory, setEditingCategory] = useState<
    Category | "new" | null
  >(null);

  const loadAll = () => {
    categoriesApi.getAll().then(setCategories);
    productsApi.getAll().then(setProducts);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Admin panel</h1>
          <button
            onClick={handleLogout}
            className="text-sm text-gray-500 hover:text-gray-900"
          >
            Chiqish
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setTab("products")}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              tab === "products"
                ? "bg-gray-900 text-white"
                : "bg-white border border-gray-200"
            }`}
          >
            Mahsulotlar
          </button>
          <button
            onClick={() => setTab("categories")}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              tab === "categories"
                ? "bg-gray-900 text-white"
                : "bg-white border border-gray-200"
            }`}
          >
            Kategoriyalar
          </button>
        </div>

        {tab === "products" &&
          (editingProduct ? (
            <ProductForm
              initial={editingProduct === "new" ? undefined : editingProduct}
              categories={categories}
              onDone={() => {
                setEditingProduct(null);
                loadAll();
              }}
              onCancel={() => setEditingProduct(null)}
            />
          ) : (
            <ProductsTable
              products={products}
              onAdd={() => setEditingProduct("new")}
              onEdit={setEditingProduct}
              onDeleted={loadAll}
            />
          ))}

        {tab === "categories" &&
          (editingCategory ? (
            <CategoryForm
              initial={editingCategory === "new" ? undefined : editingCategory}
              onDone={() => {
                setEditingCategory(null);
                loadAll();
              }}
              onCancel={() => setEditingCategory(null)}
            />
          ) : (
            <CategoriesTable
              categories={categories}
              onAdd={() => setEditingCategory("new")}
              onEdit={setEditingCategory}
              onDeleted={loadAll}
            />
          ))}
      </main>
    </div>
  );
}

function ProductsTable({
  products,
  onAdd,
  onEdit,
  onDeleted,
}: {
  products: Product[];
  onAdd: () => void;
  onEdit: (p: Product) => void;
  onDeleted: () => void;
}) {
  const handleDelete = async (id: number) => {
    if (!confirm("Mahsulotni o'chirishga ishonchingiz komilmi?")) return;
    await productsApi.remove(id);
    onDeleted();
  };

  return (
    <>
      <button
        onClick={onAdd}
        className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 mb-6"
      >
        + Yangi mahsulot qo'shish
      </button>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-left">
            <tr>
              <th className="px-4 py-3">Nomi</th>
              <th className="px-4 py-3">Narxi</th>
              <th className="px-4 py-3">Kategoriya</th>
              <th className="px-4 py-3">Holati</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-gray-100">
                <td className="px-4 py-3 font-medium text-gray-900">
                  {p.name}
                </td>
                <td className="px-4 py-3">{formatPrice(p.price)}</td>
                <td className="px-4 py-3 text-gray-500">
                  {p.category?.name || "—"}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      p.inStock
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {p.inStock ? "Mavjud" : "Tugagan"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right space-x-3 whitespace-nowrap">
                  <button
                    onClick={() => onEdit(p)}
                    className="text-gray-500 hover:text-gray-900"
                  >
                    Tahrirlash
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    O'chirish
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ProductForm({
  initial,
  categories,
  onDone,
  onCancel,
}: {
  initial?: Product;
  categories: Category[];
  onDone: () => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(initial?.name || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [price, setPrice] = useState(initial?.price ?? 0);
  const [categoryId, setCategoryId] = useState(
    initial?.categoryId ?? categories[0]?.id ?? 0
  );
  const [inStock, setInStock] = useState(initial?.inStock ?? true);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [attrs, setAttrs] = useState<{ key: string; value: string }[]>(
    initial?.attributes
      ? Object.entries(initial.attributes).map(([key, value]) => ({
          key,
          value: String(value),
        }))
      : []
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const addAttr = () => setAttrs([...attrs, { key: "", value: "" }]);
  const removeAttr = (i: number) =>
    setAttrs(attrs.filter((_, idx) => idx !== i));
  const updateAttr = (i: number, field: "key" | "value", val: string) => {
    const copy = [...attrs];
    copy[i][field] = val;
    setAttrs(copy);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", String(price));
      formData.append("categoryId", String(categoryId));
      formData.append("inStock", String(inStock));

      const attrsObject = attrs.reduce((acc, item) => {
        if (item.key) acc[item.key] = item.value;
        return acc;
      }, {} as Record<string, string>);
      if (Object.keys(attrsObject).length > 0) {
        formData.append("attributes", JSON.stringify(attrsObject));
      }

      if (imageFile) formData.append("image", imageFile);

      if (initial) {
        await productsApi.update(initial.id, formData);
      } else {
        await productsApi.create(formData);
      }
      onDone();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl space-y-4 bg-white p-6 rounded-xl border border-gray-100"
    >
      <h2 className="font-semibold text-gray-900">
        {initial ? "Mahsulotni tahrirlash" : "Yangi mahsulot"}
      </h2>

      {error && (
        <div className="bg-red-50 text-red-700 text-sm p-3 rounded-lg">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nomi
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Tavsif
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Narx (so'm)
          </label>
          <input
            type="number"
            required
            min={0}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Kategoriya
          </label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(Number(e.target.value))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Rasm
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files?.[0] || null)}
          className="w-full text-sm"
        />
        {initial?.imageUrl && !imageFile && (
          <img
            src={initial.imageUrl}
            alt=""
            className="w-20 h-20 object-cover rounded mt-2"
          />
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Qo'shimcha xususiyatlar
        </label>
        <div className="space-y-2">
          {attrs.map((attr, i) => (
            <div key={i} className="flex gap-2">
              <input
                type="text"
                placeholder="Nomi (masalan: rang)"
                value={attr.key}
                onChange={(e) => updateAttr(i, "key", e.target.value)}
                className="flex-1 border border-gray-200 rounded-lg px-3 py-1.5 text-sm"
              />
              <input
                type="text"
                placeholder="Qiymati (masalan: oq)"
                value={attr.value}
                onChange={(e) => updateAttr(i, "value", e.target.value)}
                className="flex-1 border border-gray-200 rounded-lg px-3 py-1.5 text-sm"
              />
              <button
                type="button"
                onClick={() => removeAttr(i)}
                className="text-red-500 text-sm px-2"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addAttr}
          className="text-sm text-gray-500 hover:text-gray-900 mt-2"
        >
          + Xususiyat qo'shish
        </button>
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-700">
        <input
          type="checkbox"
          checked={inStock}
          onChange={(e) => setInStock(e.target.checked)}
        />
        Mavjud (sotuvda)
      </label>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 disabled:opacity-50"
        >
          {loading ? "Saqlanmoqda..." : "Saqlash"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50"
        >
          Bekor qilish
        </button>
      </div>
    </form>
  );
}

function CategoriesTable({
  categories,
  onAdd,
  onEdit,
  onDeleted,
}: {
  categories: Category[];
  onAdd: () => void;
  onEdit: (c: Category) => void;
  onDeleted: () => void;
}) {
  const handleDelete = async (id: number) => {
    if (!confirm("Kategoriyani o'chirishga ishonchingiz komilmi?")) return;
    try {
      await categoriesApi.remove(id);
      onDeleted();
    } catch {
      alert(
        "Bu kategoriyada mahsulotlar mavjud, avval ularni o'chiring yoki boshqa kategoriyaga o'tkazing."
      );
    }
  };

  return (
    <>
      <button
        onClick={onAdd}
        className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 mb-6"
      >
        + Yangi kategoriya
      </button>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-left">
            <tr>
              <th className="px-4 py-3">Nomi</th>
              <th className="px-4 py-3">Tavsif</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c.id} className="border-t border-gray-100">
                <td className="px-4 py-3 font-medium text-gray-900">
                  {c.name}
                </td>
                <td className="px-4 py-3 text-gray-500">
                  {c.description || "—"}
                </td>
                <td className="px-4 py-3 text-right space-x-3">
                  <button
                    onClick={() => onEdit(c)}
                    className="text-gray-500 hover:text-gray-900"
                  >
                    Tahrirlash
                  </button>
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    O'chirish
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function CategoryForm({
  initial,
  onDone,
  onCancel,
}: {
  initial?: Category;
  onDone: () => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(initial?.name || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (initial) {
        await categoriesApi.update(initial.id, { name, description });
      } else {
        await categoriesApi.create({ name, description });
      }
      onDone();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md space-y-4 bg-white p-6 rounded-xl border border-gray-100"
    >
      <h2 className="font-semibold text-gray-900">
        {initial ? "Kategoriyani tahrirlash" : "Yangi kategoriya"}
      </h2>

      {error && (
        <div className="bg-red-50 text-red-700 text-sm p-3 rounded-lg">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nomi
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Tavsif
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 disabled:opacity-50"
        >
          {loading ? "Saqlanmoqda..." : "Saqlash"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50"
        >
          Bekor qilish
        </button>
      </div>
    </form>
  );
}
