export function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.15), transparent 40%), radial-gradient(circle at 80% 60%, rgba(255,255,255,0.1), transparent 40%)",
        }}
      />
      <div className="relative max-w-6xl mx-auto px-4 py-20 text-center">
        <img src="/logo.png" alt="Elma" className="h-16 mx-auto mb-4" />
        <p className="text-slate-300 text-sm tracking-widest uppercase mb-2">
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold mb-6">
          Sifatli gigiena mahsulotlari katalogi
        </h1>
        
          <a href="#categories"
          className="inline-block bg-white text-slate-900 px-7 py-5 rounded-3xl font-medium hover:bg-slate-100 transition"
        >
          Katalogni ko'rish
        </a>
      </div>
    </section>
  );
}