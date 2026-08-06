export default function Gallery() {
  const categories = ["Temple", "Aarti", "Hawan", "Devotees"];

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-maroon)] mb-4 text-center">Temple Gallery</h1>
      <p className="text-center text-sm opacity-80 mb-12 max-w-xl mx-auto">Authentic photos from Maa Baglamukhi Temple, Nalkheda.</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <div key={cat} className="aspect-square bg-[var(--color-cream)] border-2 border-dashed border-[var(--color-gold)]/40 rounded-lg flex items-center justify-center">
            <span className="text-sm font-medium text-[var(--color-maroon)] opacity-60">{cat} Photo</span>
          </div>
        ))}
        {categories.map((cat) => (
          <div key={cat + "2"} className="aspect-square bg-[var(--color-cream)] border-2 border-dashed border-[var(--color-gold)]/40 rounded-lg flex items-center justify-center">
            <span className="text-sm font-medium text-[var(--color-maroon)] opacity-60">{cat} Photo</span>
          </div>
        ))}
      </div>

      <div className="text-center mt-12 text-sm opacity-70">
        More authentic photos coming soon.
      </div>
    </div>
  );
}