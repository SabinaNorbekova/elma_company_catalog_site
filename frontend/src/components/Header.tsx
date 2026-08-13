import { Link } from "react-router-dom";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="text-2xl font-bold text-gray-900 tracking-tight"
        >
          ELMA
        </Link>
        <nav className="flex items-center gap-6 text-sm text-gray-900">
          <Link to="/" className="hover:text-gray-900">
            Bosh sahifa
          </Link>
          <a href="#footer" className="hover:text-gray-900">
            Aloqa
          </a>
        </nav>
      </div>
    </header>
  );
}
