export function Footer() {
  return (
    <footer id="footer" className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="text-white text-xl font-bold mb-2">ELMA</p>
          <p className="text-sm">
            OOO "International Paper", O'zbekiston Respublikasi
          </p>
        </div>
        <div className="text-sm space-y-1">
          <p>📞 +998 71 203 15 15</p>
          <p>✉️ sales@elma.uz</p>
          <p>🌐 elma.uz</p>
          <p>📷 Elma_Uzbekistan</p>
        </div>
      </div>
      <div className="border-t border-gray-800 text-center text-xs py-4 text-gray-500">
        © {new Date().getFullYear()} Elma. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}
